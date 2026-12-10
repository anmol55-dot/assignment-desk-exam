const { Pool } = require('pg');
const fs = require('node:fs');
const path = require('node:path');
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
pool.on('error', err => console.error('Database connection interrupted:', err.code));
async function setupDatabase() {
  if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL for PostgreSQL');
  await pool.query(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
}
module.exports = { pool, setupDatabase };
