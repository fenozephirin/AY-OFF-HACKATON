// ==============================================================================
// SERVEUR EXPRESS — DevHunt Mi-bosy Backend API (MySQL)
// Port : 3001 (configuré dans .env)
// ==============================================================================
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

// Import des routes
import authRoutes from './routes/auth.js';
import usersRoutes from './routes/users.js';
import friendsRoutes from './routes/friends.js';
import messagesRoutes from './routes/messages.js';
import coursesRoutes from './routes/courses.js';
import focusRoutes from './routes/focus.js';
import communityRoutes from './routes/community.js';
import projectsRoutes from './routes/projects.js';
import aiLogsRoutes from './routes/ai-logs.js';
import roomsRoutes from './routes/rooms.js';

const app = express();
const PORT = parseInt(process.env.PORT) || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// ── MIDDLEWARE ─────────────────────────────────────────────────────────────────
app.use(cors({
  origin: true, // Autorise dynamiquement le frontend réseau local et renvoie l'origine exacte
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Log des requêtes en développement
if (process.env.NODE_ENV !== 'production') {
  app.use((req, _res, next) => {
    console.log(`[API] ${req.method} ${req.path}`);
    next();
  });
}

// ── ROUTES ─────────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/friends', friendsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/focus', focusRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/ai-logs', aiLogsRoutes);
app.use('/api/rooms', roomsRoutes);


// ── HEALTH CHECK ──────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'OK',
    service: 'DevHunt Mi-bosy API',
    version: '1.0.0',
    database: 'MySQL (devhunt_db)',
    timestamp: new Date().toISOString(),
  });
});

// ── 404 ───────────────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Route introuvable.' });
});

// ── GESTIONNAIRE D'ERREURS GLOBAL ─────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('[Express Error]', err.stack);
  res.status(500).json({ error: 'Erreur interne du serveur.' });
});

// ── DÉMARRAGE ─────────────────────────────────────────────────────────────────
app.listen(PORT, '0.0.0.0',() => {
  console.log('');
  console.log('═══════════════════════════════════════════════════');
  console.log(`🚀 DevHunt Mi-bosy API — port ${PORT}`);
  console.log(`📡 CORS autorisé pour : ${FRONTEND_URL}`);
  console.log(`🗄️  Base de données : MySQL (${process.env.DB_NAME || 'devhunt_db'})`);
  console.log('═══════════════════════════════════════════════════');
  console.log('');
});

export default app;
