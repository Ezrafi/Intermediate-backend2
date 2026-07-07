import * as pembayaranRepository from '../repositories/pembayaranRepository.js'
import ApiError from '../utils/ApiError.js'

const ALLOWED_STATUS = ['pending', 'lunas', 'gagal']

export const getAll = async (orderId) => {
  if (orderId) {
    const pembayaran = await pembayaranRepository.findByOrderId(orderId)
    return pembayaran ? [pembayaran] : []
  }
  return pembayaranRepository.findAll()
}

export const getById = async (id) => {
  const pembayaran = await pembayaranRepository.findById(id)
  if (!pembayaran) throw new ApiError(404, 'Pembayaran tidak ditemukan')
  return pembayaran
}

export const create = async (data) => {
  if (!data.order_id) throw new ApiError(400, 'Order wajib dipilih')
  if (!data.metode_bayar || !data.metode_bayar.trim()) throw new ApiError(400, 'Metode bayar wajib diisi')
  return await pembayaranRepository.create({
    order_id: data.order_id,
    metode_bayar: data.metode_bayar.trim(),
    status_bayar: data.status_bayar || 'pending',
    tanggal_bayar: data.tanggal_bayar,
  })
}

export const update = async (id, data) => {
  if (data.status_bayar && !ALLOWED_STATUS.includes(data.status_bayar)) {
    throw new ApiError(400, 'Status harus salah satu: pending, lunas, gagal')
  }
  const pembayaran = await pembayaranRepository.update(id, {
    metode_bayar: data.metode_bayar,
    status_bayar: data.status_bayar,
    tanggal_bayar: data.tanggal_bayar,
  })
  if (!pembayaran) throw new ApiError(404, 'Pembayaran tidak ditemukan')
  return pembayaran
}

export const destroy = async (id) => {
  const pembayaran = await pembayaranRepository.destroy(id)
  if (!pembayaran) throw new ApiError(404, 'Pembayaran tidak ditemukan')
  return pembayaran
}
