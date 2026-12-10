const { randomBytes } = require('node:crypto');
const { pool } = require('../db');

function format(row) {
  if (!row) return null;
  return {
    _id: row.id, title: row.title, subject: row.subject, fileUrl: row.file_url,
    studentId: row.student_name ? { _id: row.student_id, name: row.student_name } : row.student_id,
    status: row.status, marks: row.marks ?? undefined,
    createdAt: row.created_at, updatedAt: row.updated_at
  };
}
async function create(fields, owner) {
  const result = await pool.query(
    'INSERT INTO submissions (id,title,subject,file_url,student_id) VALUES ($1,$2,$3,$4,$5) RETURNING *',
    [randomBytes(12).toString('hex'), fields.title.trim(), fields.subject.trim(), fields.fileUrl.trim(), owner]);
  return format(result.rows[0]);
}
const withStudent = 'SELECT s.*, u.name AS student_name FROM submissions s JOIN users u ON u.id=s.student_id';
async function list(owner) {
  const result = owner
    ? await pool.query(withStudent + ' WHERE s.student_id=$1 ORDER BY s.created_at DESC', [owner])
    : await pool.query(withStudent + ' ORDER BY s.created_at DESC');
  return result.rows.map(format);
}
async function find(id) {
  const result = await pool.query(withStudent + ' WHERE s.id=$1', [id]);
  return format(result.rows[0]);
}
async function edit(id, owner, fields) {
  const result = await pool.query(`
    UPDATE submissions SET title=$3, subject=$4, file_url=$5, updated_at=now(),
      marks=CASE WHEN status='Evaluated' THEN NULL ELSE marks END,
      status=CASE WHEN status='Evaluated' THEN 'Pending' ELSE status END
    WHERE id=$1 AND student_id=$2 RETURNING *`,
    [id, owner, fields.title.trim(), fields.subject.trim(), fields.fileUrl.trim()]);
  return format(result.rows[0]);
}
async function evaluate(id, fields) {
  const result = await pool.query(`
    UPDATE submissions SET status=coalesce($2,status), updated_at=now(),
      marks=CASE WHEN $3 THEN $4::double precision WHEN $2 IN ('Pending','Under Review') THEN NULL ELSE marks END
    WHERE id=$1 RETURNING *`, [id, fields.status, fields.marks !== undefined, fields.marks]);
  return format(result.rows[0]);
}
async function remove(id, owner) {
  const result = await pool.query('DELETE FROM submissions WHERE id=$1 AND student_id=$2', [id, owner]);
  return result.rowCount;
}
module.exports = { create, list, find, edit, evaluate, remove };
