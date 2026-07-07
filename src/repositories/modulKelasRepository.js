import pool from '../db.js'

export const findAll = async () => {
  const { rows } = await pool.query('SELECT * FROM modul_kelas ORDER BY id ASC')
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM modul_kelas WHERE id = $1', [id])
  return rows[0] || null
}

export const findByKelasId = async (kelasId) => {
  const { rows } = await pool.query('SELECT * FROM modul_kelas WHERE kelas_id = $1 ORDER BY urutan ASC', [kelasId])
  return rows
}

export const create = async ({ kelas_id, judul_modul, urutan }) => {
  const { rows } = await pool.query(
    'INSERT INTO modul_kelas (kelas_id, judul_modul, urutan) VALUES ($1, $2, $3) RETURNING *',
    [kelas_id, judul_modul, urutan]
  )
  return rows[0]
}

export const update = async (id, { kelas_id, judul_modul, urutan }) => {
  const { rows } = await pool.query(
    'UPDATE modul_kelas SET kelas_id = $1, judul_modul = $2, urutan = $3 WHERE id = $4 RETURNING *',
    [kelas_id, judul_modul, urutan, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query('DELETE FROM modul_kelas WHERE id = $1 RETURNING id', [id])
  return rows[0] || null
}
