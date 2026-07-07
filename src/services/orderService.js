import * as orderRepository from '../repositories/orderRepository.js'
import ApiError from '../utils/ApiError.js'

const ALLOWED_STATUS = ['pending', 'berhasil', 'gagal', 'dibatalkan']

export const getAll = async (userId) => {
  if (userId) return orderRepository.findByUserId(userId)
  return orderRepository.findAll()
}

export const getById = async (id) => {
  const order = await orderRepository.findById(id)
  if (!order) throw new ApiError(404, 'Order tidak ditemukan')
  return order
}

export const create = async (data) => {
  if (!data.user_id) throw new ApiError(400, 'User wajib dipilih')
  return await orderRepository.create({
    user_id: data.user_id,
    total_harga: data.total_harga || 0,
    status_order: data.status_order || 'pending',
  })
}

export const update = async (id, data) => {
  if (data.status_order && !ALLOWED_STATUS.includes(data.status_order)) {
    throw new ApiError(400, 'Status harus salah satu: pending, berhasil, gagal, dibatalkan')
  }
  const order = await orderRepository.update(id, {
    total_harga: data.total_harga,
    status_order: data.status_order,
  })
  if (!order) throw new ApiError(404, 'Order tidak ditemukan')
  return order
}

export const destroy = async (id) => {
  const order = await orderRepository.destroy(id)
  if (!order) throw new ApiError(404, 'Order tidak ditemukan')
  return order
}
