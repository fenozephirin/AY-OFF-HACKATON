// ==============================================================================
// ROUTES AUTH — Inscription / Connexion / Activation Email / Profil
// POST /api/auth/register
// POST /api/auth/login
// GET  /api/auth/verify-email
// POST /api/auth/resend-verification
// GET  /api/auth/me
// ==============================================================================
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import pool from '../db.js';
import { authMiddleware } from '../middleware/auth.js';
import { sendVerificationEmail } from '../services/emailService.js';

const router = express.Router();

// ── Inscription ──────────────────────────────────────────────────────────────
router.post('/register', async (req, res) => {
  const { email, password, username, displayName } = req.body;

  if (!email || !password || !username) {
    return res.status(400).json({ error: 'Email, mot de passe et username sont requis.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 6 caractères.' });
  }

  try {
    const [existing] = await pool.query(
      'SELECT id FROM users WHERE email = ? OR username = ?',
      [email, username]
    );
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Cet email ou ce nom d\'utilisateur est déjà utilisé.' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const userId = uuidv4();
    const verificationToken = uuidv4();

    await pool.query(
      `INSERT INTO users (id, username, email, password_hash, display_name, role_id, niveau, en_ligne, email_verified, verification_token)
       VALUES (?, ?, ?, ?, ?, 2, 'Débutant', TRUE, FALSE, ?)`,
      [userId, username, email, passwordHash, displayName || username, verificationToken]
    );

    // Envoi automatique de l'email de vérification SMTP Gmail (mrfloum@gmail.com)
    try {
      await sendVerificationEmail(email, displayName || username, verificationToken);
      console.log(`📧 [Email Verification] Envoyé avec succès à ${email}`);
    } catch (emailErr) {
      console.warn(`⚠️ [Email Verification] Impossible d'envoyer l'email à ${email} :`, emailErr.message);
    }

    const token = jwt.sign(
      { id: userId, email, username, role_id: 2 },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    const user = {
      id: userId, uid: userId,
      username, email,
      displayName: displayName || username,
      role: 'Apprenant Mi-bosy',
      niveau: 'Débutant',
      emailVerified: false,
      avatar_url: null,
    };

    return res.status(201).json({ token, user, message: 'Compte créé ! Un email de confirmation a été envoyé.' });
  } catch (err) {
    console.error('[/auth/register]', err.message);
    return res.status(500).json({ error: 'Erreur serveur lors de l\'inscription.' });
  }
});

// ── Activation de compte (Vérification Email) ──────────────────────────────
router.get('/verify-email', async (req, res) => {
  const { token, email } = req.query;

  if (!token) {
    return res.status(400).json({ error: 'Jeton de vérification manquant.' });
  }

  try {
    let query = 'SELECT id, username, email, email_verified FROM users WHERE verification_token = ?';
    let params = [token];

    if (email) {
      query += ' AND email = ?';
      params.push(email);
    }

    const [rows] = await pool.query(query, params);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Lien de vérification invalide ou expiré.' });
    }

    const user = rows[0];

    if (user.email_verified) {
      return res.json({ success: true, message: 'Votre compte est déjà activé !' });
    }

    await pool.query(
      'UPDATE users SET email_verified = TRUE, verification_token = NULL WHERE id = ?',
      [user.id]
    );

    return res.json({ success: true, message: 'Compte activé avec succès ! Vous pouvez à présent profiter de toutes les fonctionnalités.' });
  } catch (err) {
    console.error('[/auth/verify-email]', err.message);
    return res.status(500).json({ error: 'Erreur lors de la vérification de l\'email.' });
  }
});

// ── Renvoyer l'email de vérification ─────────────────────────────────────────
router.post('/resend-verification', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, username, email, display_name, email_verified, verification_token FROM users WHERE id = ?',
      [req.user.id]
    );

    if (rows.length === 0) return res.status(404).json({ error: 'Utilisateur introuvable.' });

    const user = rows[0];
    if (user.email_verified) {
      return res.status(400).json({ error: 'Votre compte est déjà vérifié.' });
    }

    let token = user.verification_token;
    if (!token) {
      token = uuidv4();
      await pool.query('UPDATE users SET verification_token = ? WHERE id = ?', [token, user.id]);
    }

    await sendVerificationEmail(user.email, user.display_name || user.username, token);
    return res.json({ success: true, message: `Email d'activation renvoyé à ${user.email}.` });
  } catch (err) {
    console.error('[/auth/resend-verification]', err.message);
    return res.status(500).json({ error: 'Erreur lors de l\'envoi de l\'email.' });
  }
});

// ── Connexion ─────────────────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email et mot de passe requis.' });
  }

  try {
    const [rows] = await pool.query(
      `SELECT u.*, r.name AS role_name FROM users u
       JOIN roles r ON u.role_id = r.id
       WHERE u.email = ?`,
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
    }

    const userRow = rows[0];
    const validPassword = await bcrypt.compare(password, userRow.password_hash);
    if (!validPassword) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
    }

    // Mettre à jour en_ligne
    await pool.query('UPDATE users SET en_ligne = TRUE WHERE id = ?', [userRow.id]);

    const token = jwt.sign(
      { id: userRow.id, email: userRow.email, username: userRow.username, role_id: userRow.role_id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    const user = {
      id: userRow.id, uid: userRow.id,
      username: userRow.username,
      email: userRow.email,
      displayName: userRow.display_name || userRow.username,
      role: userRow.role_name || 'Apprenant Mi-bosy',
      niveau: userRow.niveau || 'Débutant',
      emailVerified: Boolean(userRow.email_verified),
      avatar_url: userRow.avatar_url,
      bio: userRow.bio,
    };

    return res.json({ token, user });
  } catch (err) {
    console.error('[/auth/login]', err.message);
    return res.status(500).json({ error: 'Erreur serveur lors de la connexion.' });
  }
});

// ── Profil connecté ───────────────────────────────────────────────────────────
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT u.id, u.username, u.email, u.display_name, u.avatar_url, u.bio, u.niveau, u.en_ligne,
              u.email_verified, u.created_at, r.name AS role_name
       FROM users u JOIN roles r ON u.role_id = r.id
       WHERE u.id = ?`,
      [req.user.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Utilisateur introuvable.' });

    const u = rows[0];
    return res.json({
      id: u.id, uid: u.id,
      username: u.username,
      email: u.email,
      displayName: u.display_name || u.username,
      role: u.role_name,
      niveau: u.niveau,
      emailVerified: Boolean(u.email_verified),
      avatar_url: u.avatar_url,
      bio: u.bio,
      enLigne: u.en_ligne,
    });
  } catch (err) {
    console.error('[/auth/me]', err.message);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── Déconnexion (marque hors-ligne) ──────────────────────────────────────────
router.post('/logout', authMiddleware, async (req, res) => {
  try {
    await pool.query('UPDATE users SET en_ligne = FALSE WHERE id = ?', [req.user.id]);
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
