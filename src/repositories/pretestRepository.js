import pool from '../db.js'

export const findAll = async () => {
  const { rows } = await pool.query('SELECT * FROM pretest ORDER BY id ASC')
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM pretest WHERE id = $1', [id])
  return rows[0] || null
}

export const findByKelasId = async (kelasId) => {
  const { rows } = await pool.query('SELECT * FROM pretest WHERE kelas_id = $1 ORDER BY id ASC', [kelasId])
  return rows
}

export const create = async ({ kelas_id, pertanyaan, pilihan_jawaban, kunci_jawaban }) => {
  const { rows } = await pool.query(
    'INSERT INTO pretest (kelas_id, pertanyaan, pilihan_jawaban, kunci_jawaban) VALUES ($1, $2, $3, $4) RETURNING *',
    [kelas_id, pertanyaan, pilihan_jawaban, kunci_jawaban]
  )
  return rows[0]
}

export const update = async (id, { kelas_id, pertanyaan, pilihan_jawaban, kunci_jawaban }) => {
  const { rows } = await pool.query(
    'UPDATE pretest SET kelas_id = $1, pertanyaan = $2, pilihan_jawaban = $3, kunci_jawaban = $4 WHERE id = $5 RETURNING *',
    [kelas_id, pertanyaan, pilihan_jawaban, kunci_jawaban, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query('DELETE FROM pretest WHERE id = $1 RETURNING id', [id])
  return rows[0] || null
}
