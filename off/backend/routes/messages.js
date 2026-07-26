// ==============================================================================
// ROUTES MESSAGERIE DIRECTE
// GET  /api/messages/:friendId   → Messages d'une conversation
// POST /api/messages             → Envoyer un message
// ==============================================================================
import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import pool from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

/** Génère un ID de conversation déterministe (ordre alphabétique des UIDs) */
function getConvId(uid1, uid2) {
  return [uid1, uid2].sort().join('_');
}

// ── Récupérer les messages d'une conversation ─────────────────────────────────
router.get('/:friendId', authMiddleware, async (req, res) => {
  const convId = getConvId(req.user.id, req.params.friendId);

  try {
    // Créer la conversation si elle n'existe pas
    await pool.query(
      `INSERT IGNORE INTO conversations (id, participant_1, participant_2) VALUES (?, ?, ?)`,
      [convId, ...([req.user.id, req.params.friendId].sort())]
    );

    const [rows] = await pool.query(
      `SELECT m.id, m.sender_id, m.texte, m.created_at, m.lu,
              u.display_name AS sender_name
       FROM messages m
       JOIN users u ON u.id = m.sender_id
       WHERE m.conversation_id = ?
       ORDER BY m.created_at ASC
       LIMIT 100`,
      [convId]
    );

    const messages = rows.map((m) => ({
      id: m.id,
      senderId: m.sender_id,
      texte: m.texte,
      text: m.texte,
      time: new Date(m.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      isMe: m.sender_id === req.user.id,
      lu: Boolean(m.lu),
    }));

    // Marquer comme lus
    await pool.query(
      `UPDATE messages SET lu = TRUE WHERE conversation_id = ? AND sender_id != ?`,
      [convId, req.user.id]
    );

    return res.json(messages);
  } catch (err) {
    console.error('[GET /messages/:friendId]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── Envoyer un message ────────────────────────────────────────────────────────
router.post('/', authMiddleware, async (req, res) => {
  const { receiverId, texte } = req.body;
  if (!receiverId || !texte?.trim()) {
    return res.status(400).json({ error: 'receiverId et texte requis.' });
  }

  const convId = getConvId(req.user.id, receiverId);
  const msgId = uuidv4();

  try {
    // Créer la conversation si elle n'existe pas
    await pool.query(
      `INSERT IGNORE INTO conversations (id, participant_1, participant_2) VALUES (?, ?, ?)`,
      [convId, ...([req.user.id, receiverId].sort())]
    );

    await pool.query(
      `INSERT INTO messages (id, conversation_id, sender_id, texte) VALUES (?, ?, ?, ?)`,
      [msgId, convId, req.user.id, texte.trim()]
    );

    return res.status(201).json({
      id: msgId,
      senderId: req.user.id,
      texte: texte.trim(),
      text: texte.trim(),
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
      lu: false,
    });
  } catch (err) {
    console.error('[POST /messages]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
