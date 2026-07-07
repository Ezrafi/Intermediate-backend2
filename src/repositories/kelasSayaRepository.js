import pool from '../db.js'

export const findAll = async () => {
  const { rows } = await pool.query('SELECT * FROM kelas_saya ORDER BY id ASC')
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM kelas_saya WHERE id = $1', [id])
  return rows[0] || null
}

export const findByUserId = async (userId) => {
  const { rows } = await pool.query('SELECT * FROM kelas_saya WHERE user_id = $1 ORDER BY id ASC', [userId])
  return rows
}

export const create = async ({ user_id, kelas_id, status_progress }) => {
  const { rows } = await pool.query(
    'INSERT INTO kelas_saya (user_id, kelas_id, status_progress) VALUES ($1, $2, $3) RETURNING *',
    [user_id, kelas_id, status_progress || 'belum_mulai']
  )
  return rows[0]
}

export const update = async (id, { status_progress }) => {
  const { rows } = await pool.query(
    'UPDATE kelas_saya SET status_progress = $1 WHERE id = $2 RETURNING *',
    [status_progress, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query('DELETE FROM kelas_saya WHERE id = $1 RETURNING id', [id])
  return rows[0] || null
}
