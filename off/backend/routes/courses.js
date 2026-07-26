// ==============================================================================
// ROUTES COURS & PROGRESSION
// GET  /api/courses                          → Tous les cours
// GET  /api/courses/:id                      → Détail d'un cours
// GET  /api/progress                         → Mes cours suivis + progression
// POST /api/progress/enroll                  → S'inscrire à un cours
// POST /api/progress/lesson                  → Marquer une leçon complétée
// ==============================================================================
import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import pool from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// ── Tous les cours publiés ────────────────────────────────────────────────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [courses] = await pool.query(
      'SELECT * FROM courses WHERE is_published = TRUE ORDER BY created_at DESC'
    );
    return res.json(courses);
  } catch (err) {
    console.error('[GET /courses]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── Cours suivis par l'utilisateur + progression ──────────────────────────────
router.get('/enrolled', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.id AS id_cours, c.title AS titre, c.description, c.image_url AS image,
              c.categorie, e.progression, e.enrolled_at AS date_inscription,
              e.derniere_lecon_id AS derniereLecon
       FROM course_enrollments e
       JOIN courses c ON c.id = e.course_id
       WHERE e.user_id = ?
       ORDER BY e.enrolled_at DESC`,
      [req.user.id]
    );
    return res.json(rows);
  } catch (err) {
    console.error('[GET /courses/enrolled]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── S'inscrire à un cours ─────────────────────────────────────────────────────
router.post('/enroll', authMiddleware, async (req, res) => {
  const { courseId } = req.body;
  if (!courseId) return res.status(400).json({ error: 'courseId requis.' });

  try {
    const id = uuidv4();
    await pool.query(
      `INSERT IGNORE INTO course_enrollments (id, user_id, course_id, progression)
       VALUES (?, ?, ?, 0)`,
      [id, req.user.id, courseId]
    );
    return res.status(201).json({ success: true });
  } catch (err) {
    console.error('[POST /courses/enroll]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── Marquer une leçon comme complétée ────────────────────────────────────────
router.post('/lesson-progress', authMiddleware, async (req, res) => {
  const { lessonId, courseId, progression } = req.body;
  if (!lessonId) return res.status(400).json({ error: 'lessonId requis.' });

  try {
    const id = uuidv4();
    await pool.query(
      `INSERT INTO user_lesson_progress (id, user_id, lesson_id, is_completed, completed_at)
       VALUES (?, ?, ?, TRUE, NOW())
       ON DUPLICATE KEY UPDATE is_completed = TRUE, completed_at = NOW()`,
      [id, req.user.id, lessonId]
    );

    // Mettre à jour l'inscription et la progression du cours
    if (courseId) {
      const enrollId = uuidv4();
      await pool.query(
        `INSERT IGNORE INTO course_enrollments (id, user_id, course_id, progression) VALUES (?, ?, ?, 0)`,
        [enrollId, req.user.id, courseId]
      );
      if (typeof progression === 'number') {
        await pool.query(
          `UPDATE course_enrollments SET derniere_lecon_id = ?, progression = ? WHERE user_id = ? AND course_id = ?`,
          [lessonId, Math.min(100, Math.max(0, progression)), req.user.id, courseId]
        );
      } else {
        await pool.query(
          `UPDATE course_enrollments SET derniere_lecon_id = ? WHERE user_id = ? AND course_id = ?`,
          [lessonId, req.user.id, courseId]
        );
      }
    }

    return res.json({ success: true });
  } catch (err) {
    console.error('[POST /courses/lesson-progress]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
