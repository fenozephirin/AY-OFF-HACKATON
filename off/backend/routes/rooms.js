// ==============================================================================
// ROUTES ROOMS VISIO-CONFÉRENCE (Système d'approbation et d'invitation)
// POST   /api/rooms             → Créer une room (l'hôte est approuvé par défaut)
// GET    /api/rooms             → Lister les rooms actives
// GET    /api/rooms/:id         → Détails de la room & participants
// POST   /api/rooms/:id/join    → Demander à rejoindre (statut: pending)
// GET    /api/rooms/:id/requests → Liste des demandes en attente (réservé à l'hôte)
// POST   /api/rooms/:id/respond → L'hôte approuve ou rejette une demande
// POST   /api/rooms/:id/invite  → Inviter un ami (participant approuvé ou hôte)
// DELETE /api/rooms/:id/leave   → Quitter ou fermer la room
// ==============================================================================
import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import pool from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// ── 1. Créer une nouvelle room de visio-conférence ────────────────────────────
router.post('/', authMiddleware, async (req, res) => {
  const { name } = req.body;
  const roomName = name?.trim() || `Room de ${req.user.username}`;
  const roomId = uuidv4();

  try {
    // Insérer la room
    await pool.query(
      `INSERT INTO video_rooms (id, name, host_id, status) VALUES (?, ?, ?, 'active')`,
      [roomId, roomName, req.user.id]
    );

    // L'hôte est directement participant approuvé
    const partId = uuidv4();
    await pool.query(
      `INSERT INTO video_room_participants (id, room_id, user_id, status) VALUES (?, ?, ?, 'approved')`,
      [partId, roomId, req.user.id]
    );

    return res.status(201).json({
      id: roomId,
      name: roomName,
      host_id: req.user.id,
      host_name: req.user.username,
      status: 'active',
      userStatus: 'approved',
      isHost: true,
    });
  } catch (err) {
    console.error('[POST /rooms]', err.message);
    return res.status(500).json({ error: 'Erreur lors de la création de la room.' });
  }
});

// ── 2. Lister toutes les rooms actives ────────────────────────────────────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT r.id, r.name, r.host_id, r.status, r.created_at,
              u.display_name AS host_name, u.avatar_url AS host_avatar,
              (SELECT COUNT(*) FROM video_room_participants p WHERE p.room_id = r.id AND p.status = 'approved') AS total_participants,
              (SELECT p.status FROM video_room_participants p WHERE p.room_id = r.id AND p.user_id = ?) AS user_status
       FROM video_rooms r
       JOIN users u ON u.id = r.host_id
       WHERE r.status = 'active'
       ORDER BY r.created_at DESC`,
      [req.user.id]
    );

    const rooms = rows.map((r) => ({
      id: r.id,
      name: r.name,
      hostId: r.host_id,
      hostName: r.host_name || 'Anonyme',
      hostAvatar: r.host_avatar,
      totalParticipants: r.total_participants,
      userStatus: r.user_status || null, // null | 'pending' | 'approved' | 'rejected'
      isHost: r.host_id === req.user.id,
      createdAt: r.created_at,
    }));

    return res.json(rooms);
  } catch (err) {
    console.error('[GET /rooms]', err.message);
    return res.status(500).json({ error: 'Erreur lors de la récupération des rooms.' });
  }
});

// ── 3. Obtenir les détails et participants d'une room ────────────────────────
router.get('/:id', authMiddleware, async (req, res) => {
  const roomId = req.params.id;
  try {
    const [roomRows] = await pool.query(
      `SELECT r.*, u.display_name AS host_name FROM video_rooms r JOIN users u ON u.id = r.host_id WHERE r.id = ?`,
      [roomId]
    );

    if (roomRows.length === 0) {
      return res.status(404).json({ error: 'Room introuvable.' });
    }

    const room = roomRows[0];

    // Récupérer les participants
    const [participants] = await pool.query(
      `SELECT p.id, p.user_id, p.status, p.invited_by, p.joined_at,
              u.display_name AS name, u.username, u.email, u.avatar_url AS avatar
       FROM video_room_participants p
       JOIN users u ON u.id = p.user_id
       WHERE p.room_id = ?`,
      [roomId]
    );

    const myParticipation = participants.find((p) => p.user_id === req.user.id);

    return res.json({
      id: room.id,
      name: room.name,
      hostId: room.host_id,
      hostName: room.host_name,
      isHost: room.host_id === req.user.id,
      myStatus: myParticipation?.status || null,
      participants: participants.map((p) => ({
        id: p.id,
        userId: p.user_id,
        name: p.name || p.username,
        username: p.username,
        email: p.email,
        avatar: p.avatar,
        status: p.status,
        invitedBy: p.invited_by,
        isHost: p.user_id === room.host_id,
      })),
    });
  } catch (err) {
    console.error('[GET /rooms/:id]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── 4. Demander à rejoindre une room (Statut: pending) ────────────────────────
router.post('/:id/join', authMiddleware, async (req, res) => {
  const roomId = req.params.id;

  try {
    // Vérifier si la room existe et est active
    const [rooms] = await pool.query('SELECT host_id FROM video_rooms WHERE id = ? AND status = "active"', [roomId]);
    if (rooms.length === 0) {
      return res.status(404).json({ error: 'Room fermée ou introuvable.' });
    }

    // Vérifier si une participation existe déjà
    const [existing] = await pool.query(
      'SELECT id, status FROM video_room_participants WHERE room_id = ? AND user_id = ?',
      [roomId, req.user.id]
    );

    if (existing.length > 0) {
      const status = existing[0].status;
      if (status === 'approved') return res.json({ success: true, status: 'approved', message: 'Déjà approuvé dans cette room.' });
      if (status === 'pending') return res.json({ success: true, status: 'pending', message: 'Votre demande est en attente d\'approbation par l\'hôte.' });
      if (status === 'rejected') return res.status(403).json({ error: 'Votre demande d\'accès a été refusée par l\'hôte.' });
    }

    // Insérer la demande en attente (pending)
    const partId = uuidv4();
    await pool.query(
      `INSERT INTO video_room_participants (id, room_id, user_id, status) VALUES (?, ?, ?, 'pending')`,
      [partId, roomId, req.user.id]
    );

    return res.status(201).json({
      success: true,
      status: 'pending',
      message: 'Demande transmise à l\'hôte. Vous serez connecté dès approbation.',
    });
  } catch (err) {
    console.error('[POST /rooms/:id/join]', err.message);
    return res.status(500).json({ error: 'Erreur lors de la demande d\'accès.' });
  }
});

// ── 5. Récupérer les demandes en attente (pour l'hôte) ───────────────────────
router.get('/:id/requests', authMiddleware, async (req, res) => {
  const roomId = req.params.id;
  try {
    // Vérifier que l'utilisateur est l'hôte
    const [rooms] = await pool.query('SELECT host_id FROM video_rooms WHERE id = ?', [roomId]);
    if (rooms.length === 0 || rooms[0].host_id !== req.user.id) {
      return res.status(403).json({ error: 'Réservé à l\'hôte de la room.' });
    }

    const [requests] = await pool.query(
      `SELECT p.id AS requestId, p.user_id AS userId, p.joined_at AS dateRequest,
              u.display_name AS name, u.username, u.email, u.avatar_url AS avatar
       FROM video_room_participants p
       JOIN users u ON u.id = p.user_id
       WHERE p.room_id = ? AND p.status = 'pending'`,
      [roomId]
    );

    return res.json(requests);
  } catch (err) {
    console.error('[GET /rooms/:id/requests]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── 6. L'hôte approuve ou refuse une demande ─────────────────────────────────
router.post('/:id/respond', authMiddleware, async (req, res) => {
  const roomId = req.params.id;
  const { targetUserId, action } = req.body; // action: 'approve' | 'reject'

  if (!targetUserId || !['approve', 'reject'].includes(action)) {
    return res.status(400).json({ error: 'targetUserId et action (approve/reject) requis.' });
  }

  try {
    // Vérifier l'hôte
    const [rooms] = await pool.query('SELECT host_id FROM video_rooms WHERE id = ?', [roomId]);
    if (rooms.length === 0 || rooms[0].host_id !== req.user.id) {
      return res.status(403).json({ error: 'Seul l\'hôte peut approuver ou rejeter les entrées.' });
    }

    const newStatus = action === 'approve' ? 'approved' : 'rejected';

    await pool.query(
      `UPDATE video_room_participants SET status = ? WHERE room_id = ? AND user_id = ?`,
      [newStatus, roomId, targetUserId]
    );

    return res.json({ success: true, targetUserId, status: newStatus });
  } catch (err) {
    console.error('[POST /rooms/:id/respond]', err.message);
    return res.status(500).json({ error: 'Erreur lors de la réponse.' });
  }
});

// ── 7. Inviter un ami à la room (ceux qui ont rejoint peuvent inviter) ──────
router.post('/:id/invite', authMiddleware, async (req, res) => {
  const roomId = req.params.id;
  const { friendId } = req.body;

  if (!friendId) return res.status(400).json({ error: 'friendId requis.' });

  try {
    // Vérifier que l'inviteur est déjà approuvé dans la room
    const [inviter] = await pool.query(
      'SELECT status FROM video_room_participants WHERE room_id = ? AND user_id = ? AND status = "approved"',
      [roomId, req.user.id]
    );
    if (inviter.length === 0) {
      return res.status(403).json({ error: 'Vous devez être membre de la room pour inviter des amis.' });
    }

    // Ajouter ou mettre à jour la personne invitée
    const partId = uuidv4();
    await pool.query(
      `INSERT INTO video_room_participants (id, room_id, user_id, status, invited_by)
       VALUES (?, ?, ?, 'pending', ?)
       ON DUPLICATE KEY UPDATE invited_by = ?`,
      [partId, roomId, friendId, req.user.id, req.user.id]
    );

    return res.json({ success: true, message: 'Invitation envoyée !' });
  } catch (err) {
    console.error('[POST /rooms/:id/invite]', err.message);
    return res.status(500).json({ error: 'Erreur lors de l\'invitation.' });
  }
});

// ── 8. Quitter / Fermer une room ─────────────────────────────────────────────
router.delete('/:id/leave', authMiddleware, async (req, res) => {
  const roomId = req.params.id;
  try {
    const [rooms] = await pool.query('SELECT host_id FROM video_rooms WHERE id = ?', [roomId]);
    if (rooms.length > 0 && rooms[0].host_id === req.user.id) {
      // L'hôte ferme la room
      await pool.query('UPDATE video_rooms SET status = "ended" WHERE id = ?', [roomId]);
      return res.json({ success: true, message: 'La room a été fermée par l\'hôte.' });
    }

    // Un membre quitte
    await pool.query('DELETE FROM video_room_participants WHERE room_id = ? AND user_id = ?', [roomId, req.user.id]);
    return res.json({ success: true, message: 'Vous avez quitté la room.' });
  } catch (err) {
    console.error('[DELETE /rooms/:id/leave]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
