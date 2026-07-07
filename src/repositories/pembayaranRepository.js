import pool from '../db.js'

export const findAll = async () => {
  const { rows } = await pool.query('SELECT * FROM pembayaran ORDER BY id ASC')
  return rows
}

export const findById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM pembayaran WHERE id = $1', [id])
  return rows[0] || null
}

export const findByOrderId = async (orderId) => {
  const { rows } = await pool.query('SELECT * FROM pembayaran WHERE order_id = $1', [orderId])
  return rows[0] || null
}

export const create = async ({ order_id, metode_bayar, status_bayar, tanggal_bayar }) => {
  const { rows } = await pool.query(
    'INSERT INTO pembayaran (order_id, metode_bayar, status_bayar, tanggal_bayar) VALUES ($1, $2, $3, $4) RETURNING *',
    [order_id, metode_bayar, status_bayar || 'pending', tanggal_bayar]
  )
  return rows[0]
}

export const update = async (id, { metode_bayar, status_bayar, tanggal_bayar }) => {
  const { rows } = await pool.query(
    'UPDATE pembayaran SET metode_bayar = $1, status_bayar = $2, tanggal_bayar = $3 WHERE id = $4 RETURNING *',
    [metode_bayar, status_bayar, tanggal_bayar, id]
  )
  return rows[0] || null
}

export const destroy = async (id) => {
  const { rows } = await pool.query('DELETE FROM pembayaran WHERE id = $1 RETURNING id', [id])
  return rows[0] || null
}
