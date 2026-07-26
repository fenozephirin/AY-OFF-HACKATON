// ==============================================================================
// ROUTES AMIS — Réseau social entre apprenants
// GET    /api/friends            → Liste des amis de l'utilisateur connecté
// POST   /api/friends            → Ajouter un ami (mutuel)
// DELETE /api/friends/:friendId  → Retirer un ami (mutuel)
// ==============================================================================
import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import pool from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// ── Liste des amis ────────────────────────────────────────────────────────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT u.id, u.username, u.email, u.display_name, u.avatar_url, u.niveau, u.en_ligne,
              f.created_at AS date_ajout
       FROM friendships f
       JOIN users u ON u.id = f.friend_id
       WHERE f.user_id = ? AND f.status = 'accepted'
       ORDER BY u.display_name`,
      [req.user.id]
    );

    const amis = rows.map((u) => ({
      id: u.id, uid: u.id,
      nom: u.display_name || u.username,
      username: u.username,
      email: u.email,
      role: 'Apprenant Mi-bosy',
      niveau: u.niveau || 'Membre',
      avatar: u.avatar_url,
      enLigne: Boolean(u.en_ligne),
      dateAjout: u.date_ajout,
    }));

    return res.json(amis);
  } catch (err) {
    console.error('[GET /friends]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── Ajouter un ami (lien mutuel) ──────────────────────────────────────────────
router.post('/', authMiddleware, async (req, res) => {
  const { friendId } = req.body;
  if (!friendId) return res.status(400).json({ error: 'friendId requis.' });
  if (friendId === req.user.id) return res.status(400).json({ error: 'Impossible de s\'ajouter soi-même.' });

  try {
    // Vérifier si déjà ami
    const [existing] = await pool.query(
      'SELECT id FROM friendships WHERE user_id = ? AND friend_id = ?',
      [req.user.id, friendId]
    );
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Déjà dans votre liste d\'amis.' });
    }

    // Vérifier que l'ami existe
    const [friendRows] = await pool.query(
      'SELECT id, username, email, display_name, avatar_url, niveau, en_ligne FROM users WHERE id = ?',
      [friendId]
    );
    if (friendRows.length === 0) return res.status(404).json({ error: 'Utilisateur introuvable.' });

    // Ajouter lien mutuel dans les deux sens
    await pool.query(
      'INSERT IGNORE INTO friendships (id, user_id, friend_id, status) VALUES (?, ?, ?, "accepted")',
      [uuidv4(), req.user.id, friendId]
    );
    await pool.query(
      'INSERT IGNORE INTO friendships (id, user_id, friend_id, status) VALUES (?, ?, ?, "accepted")',
      [uuidv4(), friendId, req.user.id]
    );

    const f = friendRows[0];
    return res.status(201).json({
      success: true,
      ami: {
        id: f.id, uid: f.id,
        nom: f.display_name || f.username,
        username: f.username,
        email: f.email,
        role: 'Apprenant Mi-bosy',
        niveau: f.niveau || 'Membre',
        avatar: f.avatar_url,
        enLigne: Boolean(f.en_ligne),
      },
    });
  } catch (err) {
    console.error('[POST /friends]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── Supprimer un ami (mutuel) ─────────────────────────────────────────────────
router.delete('/:friendId', authMiddleware, async (req, res) => {
  const { friendId } = req.params;
  try {
    await pool.query(
      'DELETE FROM friendships WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)',
      [req.user.id, friendId, friendId, req.user.id]
    );
    return res.json({ success: true });
  } catch (err) {
    console.error('[DELETE /friends/:friendId]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
