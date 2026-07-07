import pool from '../db.js'

export const findAll = async () => {
  const { rows } = await pool.query('SELECT * FROM order_detail ORDER BY id ASC')
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM order_detail WHERE id = $1', [id])
  return rows[0] || null
}

export const findByOrderId = async (orderId) => {
  const { rows } = await pool.query('SELECT * FROM order_detail WHERE order_id = $1 ORDER BY id ASC', [orderId])
  return rows
}

export const create = async ({ order_id, kelas_id, harga_satuan }) => {
  const { rows } = await pool.query(
    'INSERT INTO order_detail (order_id, kelas_id, harga_satuan) VALUES ($1, $2, $3) RETURNING *',
    [order_id, kelas_id, harga_satuan]
  )
  return rows[0]
}

export const update = async (id, { order_id, kelas_id, harga_satuan }) => {
  const { rows } = await pool.query(
    'UPDATE order_detail SET order_id = $1, kelas_id = $2, harga_satuan = $3 WHERE id = $4 RETURNING *',
    [order_id, kelas_id, harga_satuan, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query('DELETE FROM order_detail WHERE id = $1 RETURNING id', [id])
  return rows[0] || null
}
