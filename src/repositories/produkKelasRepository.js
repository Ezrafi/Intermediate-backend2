import pool from '../db.js'

export const findAll = async () => {
  const { rows } = await pool.query('SELECT * FROM produk_kelas ORDER BY id ASC')
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM produk_kelas WHERE id = $1', [id])
  return rows[0] || null
}

export const create = async ({ tutor_id, kategori_id, judul, deskripsi, harga, gambar }) => {
  const { rows } = await pool.query(
    'INSERT INTO produk_kelas (tutor_id, kategori_id, judul, deskripsi, harga, gambar) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [tutor_id, kategori_id, judul, deskripsi, harga, gambar]
  )
  return rows[0]
}

export const update = async (id, { tutor_id, kategori_id, judul, deskripsi, harga, gambar }) => {
  const { rows } = await pool.query(
    'UPDATE produk_kelas SET tutor_id = $1, kategori_id = $2, judul = $3, deskripsi = $4, harga = $5, gambar = $6 WHERE id = $7 RETURNING *',
    [tutor_id, kategori_id, judul, deskripsi, harga, gambar, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query('DELETE FROM produk_kelas WHERE id = $1 RETURNING id', [id])
  return rows[0] || null
}
