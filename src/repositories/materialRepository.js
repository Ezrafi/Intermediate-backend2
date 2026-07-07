import pool from '../db.js'

const ALLOWED_TIPE = ['rangkuman', 'video', 'quiz']

export const findAll = async () => {
  const { rows } = await pool.query('SELECT * FROM material ORDER BY id ASC')
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM material WHERE id = $1', [id])
  return rows[0] || null
}

export const findByModulId = async (modulId) => {
  const { rows } = await pool.query('SELECT * FROM material WHERE modul_id = $1 ORDER BY urutan ASC', [modulId])
  return rows
}

export const create = async ({ modul_id, tipe, judul, konten_url, urutan }) => {
  const { rows } = await pool.query(
    'INSERT INTO material (modul_id, tipe, judul, konten_url, urutan) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [modul_id, tipe, judul, konten_url, urutan]
  )
  return rows[0]
}

export const update = async (id, { modul_id, tipe, judul, konten_url, urutan }) => {
  const { rows } = await pool.query(
    'UPDATE material SET modul_id = $1, tipe = $2, judul = $3, konten_url = $4, urutan = $5 WHERE id = $6 RETURNING *',
    [modul_id, tipe, judul, konten_url, urutan, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query('DELETE FROM material WHERE id = $1 RETURNING id', [id])
  return rows[0] || null
}
