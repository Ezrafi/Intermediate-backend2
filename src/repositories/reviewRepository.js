import pool from '../db.js'

export const findAll = async () => {
  const { rows } = await pool.query('SELECT * FROM review ORDER BY id ASC')
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM review WHERE id = $1', [id])
  return rows[0] || null
}

export const findByKelasId = async (kelasId) => {
  const { rows } = await pool.query('SELECT * FROM review WHERE kelas_id = $1 ORDER BY id ASC', [kelasId])
  return rows
}

export const create = async ({ user_id, kelas_id, rating, komentar }) => {
  const { rows } = await pool.query(
    'INSERT INTO review (user_id, kelas_id, rating, komentar) VALUES ($1, $2, $3, $4) RETURNING *',
    [user_id, kelas_id, rating, komentar]
  )
  return rows[0]
}

export const update = async (id, { rating, komentar }) => {
  const { rows } = await pool.query(
    'UPDATE review SET rating = $1, komentar = $2 WHERE id = $3 RETURNING *',
    [rating, komentar, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query('DELETE FROM review WHERE id = $1 RETURNING id', [id])
  return rows[0] || null
}
