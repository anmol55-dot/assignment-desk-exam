const { randomBytes } = require('node:crypto');
const { pool } = require('../db');

async function create({ name, email, password, role }) {
  const id = randomBytes(12).toString('hex');
  const result = await pool.query(
    'INSERT INTO users (id,name,email,password,role) VALUES ($1,$2,$3,$4,$5) RETURNING id AS _id,name,email,role',
    [id, name.trim(), email, password, role]
  );
  return result.rows[0];
}
async function findById(id) {
  const result = await pool.query('SELECT id AS _id,name,email,role FROM users WHERE id=$1', [id]);
  return result.rows[0];
}
async function findForLogin(email) {
  const result = await pool.query('SELECT id AS _id,name,email,role,password FROM users WHERE email=$1', [email]);
  return result.rows[0];
}
module.exports = { create, findById, findForLogin };
