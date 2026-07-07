import pool from '../db.js'

export const findAll = async () => {
  const { rows } = await pool.query('SELECT id, nama, email, created_at, updated_at FROM "user" ORDER BY id ASC')
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query('SELECT id, nama, email, created_at, updated_at FROM "user" WHERE id = $1', [id])
  return rows[0] || null
}

export const create = async ({ nama, email, password }) => {
  const { rows } = await pool.query(
    'INSERT INTO "user" (nama, email, password) VALUES ($1, $2, $3) RETURNING id, nama, email, created_at, updated_at',
    [nama, email, password]
  )
  return rows[0]
}

export const update = async (id, { nama, email, password }) => {
  const { rows } = await pool.query(
    'UPDATE "user" SET nama = $1, email = $2, password = $3 WHERE id = $4 RETURNING id, nama, email, created_at, updated_at',
    [nama, email, password, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query('DELETE FROM "user" WHERE id = $1 RETURNING id', [id])
  return rows[0] || null
}
