// ==============================================================================
// ROUTES COMMUNAUTÉ (POSTS)
// GET  /api/community    → Posts récents
// POST /api/community    → Publier un post
// POST /api/community/:id/like → Liker un post
// ==============================================================================
import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import pool from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.id, p.titre, p.contenu, p.tags, p.likes, p.created_at,
              u.id AS user_id, u.display_name AS auteur, u.avatar_url AS avatar
       FROM community_posts p
       JOIN users u ON u.id = p.user_id
       ORDER BY p.created_at DESC
       LIMIT 30`
    );

    const posts = rows.map((p) => ({
      id: p.id,
      auteur: p.auteur,
      auteurUid: p.user_id,
      avatar: p.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.user_id}`,
      titre: p.titre,
      contenu: p.contenu,
      tags: p.tags ? JSON.parse(p.tags) : [],
      likes: p.likes,
      commentairesCount: 0,
      date: new Date(p.created_at).toLocaleDateString('fr-FR'),
    }));

    return res.json(posts);
  } catch (err) {
    console.error('[GET /community]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  const { contenu, titre, tags } = req.body;
  if (!contenu?.trim()) return res.status(400).json({ error: 'Le contenu est requis.' });

  try {
    const id = uuidv4();
    await pool.query(
      `INSERT INTO community_posts (id, user_id, titre, contenu, tags) VALUES (?, ?, ?, ?, ?)`,
      [id, req.user.id, titre || null, contenu.trim(), tags ? JSON.stringify(tags) : null]
    );

    const [userRows] = await pool.query(
      'SELECT display_name, avatar_url FROM users WHERE id = ?',
      [req.user.id]
    );
    const u = userRows[0];

    return res.status(201).json({
      id,
      auteur: u?.display_name || req.user.username,
      auteurUid: req.user.id,
      avatar: u?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${req.user.id}`,
      titre: titre || null,
      contenu: contenu.trim(),
      tags: tags || [],
      likes: 0,
      commentairesCount: 0,
      date: 'À l\'instant',
    });
  } catch (err) {
    console.error('[POST /community]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

router.post('/:id/like', authMiddleware, async (req, res) => {
  try {
    await pool.query(
      'UPDATE community_posts SET likes = likes + 1 WHERE id = ?',
      [req.params.id]
    );
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
