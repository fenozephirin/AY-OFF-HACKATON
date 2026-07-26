// ==============================================================================
// ROUTES FOCUS TIME
// GET  /api/focus        → Mes sessions focus
// POST /api/focus        → Nouvelle session
// PUT  /api/focus/:id    → Terminer une session (ended_at)
// ==============================================================================
import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import pool from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM focus_sessions WHERE user_id = ? ORDER BY started_at DESC LIMIT 50`,
      [req.user.id]
    );
    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  const { duration_minutes, notes } = req.body;
  if (!duration_minutes) return res.status(400).json({ error: 'duration_minutes requis.' });

  try {
    const id = uuidv4();
    await pool.query(
      `INSERT INTO focus_sessions (id, user_id, duration_minutes, notes, started_at)
       VALUES (?, ?, ?, ?, NOW())`,
      [id, req.user.id, duration_minutes, notes || null]
    );
    return res.status(201).json({ id, success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    await pool.query(
      `UPDATE focus_sessions SET ended_at = NOW() WHERE id = ? AND user_id = ?`,
      [req.params.id, req.user.id]
    );
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
