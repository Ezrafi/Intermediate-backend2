import pool from '../db.js'

export const findAll = async () => {
  const { rows } = await pool.query(
    'SELECT * FROM kategori_kelas ORDER BY id ASC'
  )
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query(
    'SELECT * FROM kategori_kelas WHERE id = $1',
    [id]
  )
  return rows[0] || null
}

export const create = async ({ nama_kategori }) => {
  const { rows } = await pool.query(
    'INSERT INTO kategori_kelas (nama_kategori) VALUES ($1) RETURNING *',
    [nama_kategori]
  )
  return rows[0]
}

export const update = async (id, { nama_kategori }) => {
  const { rows } = await pool.query(
    'UPDATE kategori_kelas SET nama_kategori = $1 WHERE id = $2 RETURNING *',
    [nama_kategori, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query(
    'DELETE FROM kategori_kelas WHERE id = $1 RETURNING *',
    [id]
  )
  return rows[0] || null
}
