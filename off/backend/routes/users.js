// ==============================================================================
// ROUTES UTILISATEURS — Recherche, profil public, mise à jour
// GET    /api/users/search?q=
// GET    /api/users/:id
// PUT    /api/users/:id
// ==============================================================================
import express from 'express';
import pool from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// ── Amis actuellement connectés ────────────────────────────────────────────────
router.get('/online-friends', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT u.id, u.username, u.email, u.display_name, u.avatar_url, u.niveau, u.en_ligne
       FROM friendships f
       JOIN users u ON u.id = f.friend_id
       WHERE f.user_id = ? AND f.status = 'accepted' AND u.en_ligne = TRUE
       ORDER BY u.display_name`,
      [req.user.id]
    );

    const onlineFriends = rows.map((u) => ({
      id: u.id, uid: u.id,
      name: u.display_name || u.username,
      username: u.username,
      email: u.email,
      avatar: u.avatar_url,
      niveau: u.niveau,
      enLigne: true,
    }));

    return res.json(onlineFriends);
  } catch (err) {
    console.error('[/users/online-friends]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── Recherche d'utilisateurs (pour ajouter des amis) ──────────────────────────
router.get('/search', authMiddleware, async (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length < 2) {
    return res.status(400).json({ error: 'La recherche doit contenir au moins 2 caractères.' });
  }

  try {
    const term = `%${q.trim()}%`;
    const [rows] = await pool.query(
      `SELECT id, username, email, display_name, avatar_url, niveau, en_ligne
       FROM users
       WHERE (username LIKE ? OR email LIKE ? OR display_name LIKE ?)
         AND id != ?
       LIMIT 10`,
      [term, term, term, req.user.id]
    );

    const users = rows.map((u) => ({
      id: u.id, uid: u.id,
      username: u.username,
      email: u.email,
      displayName: u.display_name || u.username,
      nom: u.display_name || u.username,
      avatar: u.avatar_url || null,
      niveau: u.niveau,
      role: 'Apprenant Mi-bosy',
      enLigne: Boolean(u.en_ligne),
    }));

    return res.json(users);
  } catch (err) {
    console.error('[/users/search]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── Profil public d'un utilisateur ───────────────────────────────────────────
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT u.id, u.username, u.email, u.display_name, u.avatar_url, u.bio, u.niveau, u.en_ligne,
              u.created_at, r.name AS role_name
       FROM users u JOIN roles r ON u.role_id = r.id
       WHERE u.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Utilisateur introuvable.' });

    const u = rows[0];
    return res.json({
      id: u.id, uid: u.id,
      username: u.username,
      email: u.email,
      displayName: u.display_name || u.username,
      nom: u.display_name || u.username,
      role: u.role_name,
      niveau: u.niveau,
      avatar_url: u.avatar_url,
      bio: u.bio,
      enLigne: Boolean(u.en_ligne),
    });
  } catch (err) {
    console.error('[/users/:id]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── Mettre à jour son profil ──────────────────────────────────────────────────
router.put('/:id', authMiddleware, async (req, res) => {
  if (req.params.id !== req.user.id) {
    return res.status(403).json({ error: 'Accès refusé.' });
  }

  const { displayName, bio, niveau, avatar_url } = req.body;

  try {
    await pool.query(
      `UPDATE users SET display_name = ?, bio = ?, niveau = ?, avatar_url = ? WHERE id = ?`,
      [displayName, bio, niveau, avatar_url, req.user.id]
    );
    return res.json({ success: true });
  } catch (err) {
    console.error('[PUT /users/:id]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
