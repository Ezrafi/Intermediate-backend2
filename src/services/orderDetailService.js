import * as orderDetailRepository from '../repositories/orderDetailRepository.js'
import ApiError from '../utils/ApiError.js'

export const getAll = async (orderId) => {
  if (orderId) return orderDetailRepository.findByOrderId(orderId)
  return orderDetailRepository.findAll()
}

export const getById = async (id) => {
  const detail = await orderDetailRepository.findById(id)
  if (!detail) throw new ApiError(404, 'Detail order tidak ditemukan')
  return detail
}

export const create = async (data) => {
  if (!data.order_id) throw new ApiError(400, 'Order wajib dipilih')
  if (!data.kelas_id) throw new ApiError(400, 'Kelas wajib dipilih')
  if (!data.harga_satuan && data.harga_satuan !== 0) throw new ApiError(400, 'Harga satuan wajib diisi')
  return await orderDetailRepository.create({
    order_id: data.order_id,
    kelas_id: data.kelas_id,
    harga_satuan: data.harga_satuan,
  })
}

export const update = async (id, data) => {
  const detail = await orderDetailRepository.update(id, {
    order_id: data.order_id,
    kelas_id: data.kelas_id,
    harga_satuan: data.harga_satuan,
  })
  if (!detail) throw new ApiError(404, 'Detail order tidak ditemukan')
  return detail
}

export const destroy = async (id) => {
  const detail = await orderDetailRepository.destroy(id)
  if (!detail) throw new ApiError(404, 'Detail order tidak ditemukan')
  return detail
}
