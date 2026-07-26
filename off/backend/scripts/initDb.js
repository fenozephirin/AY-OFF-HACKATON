// ==============================================================================
// SCRIPT D'INITIALISATION — Crée la base de données et les tables
// Exécuter : node scripts/initDb.js
// ==============================================================================
import mysql from 'mysql2/promise';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';
dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));

async function initDb() {
  console.log('🔧 Initialisation de la base de données MySQL DevHunt...\n');

  let connection;
  try {
    // Connexion sans spécifier la BDD (pour la créer)
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      multipleStatements: true,
    });

    console.log('✅ Connexion MySQL établie.');

    // Lire et exécuter le schema SQL
    const schemaPath = join(__dirname, '..', 'schema.sql');
    const schemaSql = readFileSync(schemaPath, 'utf-8');

    // Diviser en statements individuels pour mysql2
    const statements = schemaSql
      .split(';')
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !s.startsWith('--'));

    for (const stmt of statements) {
      try {
        await connection.query(stmt);
        if (stmt.toUpperCase().startsWith('CREATE TABLE')) {
          const tableName = stmt.match(/CREATE TABLE IF NOT EXISTS (\w+)/i)?.[1];
          if (tableName) console.log(`  ✔ Table créée : ${tableName}`);
        } else if (stmt.toUpperCase().startsWith('CREATE DATABASE')) {
          console.log('  ✔ Base devhunt_db créée (ou déjà existante).');
        }
      } catch (err) {
        if (!err.message.includes('already exists')) {
          console.warn(`  ⚠ [WARN] ${err.message.slice(0, 80)}`);
        }
      }
    }

    console.log('\n✅ Base de données initialisée avec succès !');
    console.log('👉 Démarrez le serveur avec : npm run dev\n');
  } catch (err) {
    console.error('❌ Erreur d\'initialisation :', err.message);
    console.error('\n👉 Vérifiez vos identifiants dans backend/.env');
    console.error('   DB_HOST, DB_USER, DB_PASSWORD\n');
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
}

initDb();
