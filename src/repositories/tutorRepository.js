import pool from '../db.js'

export const findAll = async () => {
  const { rows } = await pool.query('SELECT * FROM tutor ORDER BY id ASC')
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM tutor WHERE id = $1', [id])
  return rows[0] || null
}

export const create = async ({ nama, bio, foto }) => {
  const { rows } = await pool.query(
    'INSERT INTO tutor (nama, bio, foto) VALUES ($1, $2, $3) RETURNING *',
    [nama, bio, foto]
  )
  return rows[0]
}

export const update = async (id, { nama, bio, foto }) => {
  const { rows } = await pool.query(
    'UPDATE tutor SET nama = $1, bio = $2, foto = $3 WHERE id = $4 RETURNING *',
    [nama, bio, foto, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query('DELETE FROM tutor WHERE id = $1 RETURNING id', [id])
  return rows[0] || null
}
