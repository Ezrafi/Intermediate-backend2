import pool from '../db.js'

export const findAll = async () => {
  const { rows } = await pool.query('SELECT * FROM "order" ORDER BY id ASC')
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM "order" WHERE id = $1', [id])
  return rows[0] || null
}

export const findByUserId = async (userId) => {
  const { rows } = await pool.query('SELECT * FROM "order" WHERE user_id = $1 ORDER BY id ASC', [userId])
  return rows
}

export const create = async ({ user_id, total_harga, status_order }) => {
  const { rows } = await pool.query(
    'INSERT INTO "order" (user_id, total_harga, status_order) VALUES ($1, $2, $3) RETURNING *',
    [user_id, total_harga, status_order || 'pending']
  )
  return rows[0]
}

export const update = async (id, { total_harga, status_order }) => {
  const { rows } = await pool.query(
    'UPDATE "order" SET total_harga = $1, status_order = $2 WHERE id = $3 RETURNING *',
    [total_harga, status_order, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query('DELETE FROM "order" WHERE id = $1 RETURNING id', [id])
  return rows[0] || null
}
