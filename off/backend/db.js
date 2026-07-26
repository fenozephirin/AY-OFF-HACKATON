// ==============================================================================
// POOL DE CONNEXIONS MySQL2 — DevHunt Mi-bosy
// ==============================================================================
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'devhunt_db',
  waitForConnections: true,
  connectionLimit: 20,
  queueLimit: 0,
  charset: 'utf8mb4',
  timezone: '+00:00',
});

// Test de connexion au démarrage
pool.getConnection()
  .then((conn) => {
    console.log('✅ [MySQL] Connexion réussie à la base devhunt_db');
    conn.release();
  })
  .catch((err) => {
    console.error('❌ [MySQL] Connexion échouée :', err.message);
    console.error('👉 Vérifiez : DB_HOST, DB_USER, DB_PASSWORD, DB_NAME dans backend/.env');
  });

export default pool;
