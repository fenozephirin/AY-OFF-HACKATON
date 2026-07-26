// ==============================================================================
// ROUTES PROJETS UTILISATEUR (Workspace)
// GET  /api/projects         → Mes projets
// POST /api/projects         → Créer un projet
// PUT  /api/projects/:id     → Mettre à jour (code, statut, progression)
// DELETE /api/projects/:id   → Supprimer
// ==============================================================================
import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import pool from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM user_projects WHERE user_id = ? ORDER BY updated_at DESC`,
      [req.user.id]
    );
    const projects = rows.map((p) => ({
      ...p,
      technologies: p.technologies ? JSON.parse(p.technologies) : [],
      fichiers: [{ nom: `main.${p.langage}`, code: p.code_principal || '' }],
    }));
    return res.json(projects);
  } catch (err) {
    console.error('[GET /projects]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  const { nom, description, langage, technologies, code_principal } = req.body;
  if (!nom) return res.status(400).json({ error: 'Le nom du projet est requis.' });

  try {
    const id = uuidv4();
    await pool.query(
      `INSERT INTO user_projects (id, user_id, nom, description, langage, technologies, code_principal, statut, progression)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'En cours', 0)`,
      [id, req.user.id, nom, description || '', langage || 'javascript',
        technologies ? JSON.stringify(technologies) : null, code_principal || '']
    );
    return res.status(201).json({ id, success: true });
  } catch (err) {
    console.error('[POST /projects]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  const { code_principal, statut, progression, nom, description } = req.body;
  try {
    await pool.query(
      `UPDATE user_projects
       SET code_principal = COALESCE(?, code_principal),
           statut = COALESCE(?, statut),
           progression = COALESCE(?, progression),
           nom = COALESCE(?, nom),
           description = COALESCE(?, description)
       WHERE id = ? AND user_id = ?`,
      [code_principal, statut, progression, nom, description, req.params.id, req.user.id]
    );
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM user_projects WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
