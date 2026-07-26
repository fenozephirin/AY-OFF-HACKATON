// ==============================================================================
// ROUTES LOGS IA VOCALE
// POST /api/ai-logs   → Enregistrer une interaction Bingo/IA
// GET  /api/ai-logs   → Mes interactions IA
// ==============================================================================
import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import pool from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  const { transcript_text, ai_response_text, sentiment_score } = req.body;
  try {
    const id = uuidv4();
    await pool.query(
      `INSERT INTO ai_vocal_logs (id, user_id, transcript_text, ai_response_text, sentiment_score)
       VALUES (?, ?, ?, ?, ?)`,
      [id, req.user.id, transcript_text || null, ai_response_text || null, sentiment_score || null]
    );
    return res.status(201).json({ id, success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM ai_vocal_logs WHERE user_id = ? ORDER BY created_at DESC LIMIT 20`,
      [req.user.id]
    );
    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
