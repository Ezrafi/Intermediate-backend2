import * as kelasSayaRepository from '../repositories/kelasSayaRepository.js'
import ApiError from '../utils/ApiError.js'

const ALLOWED_STATUS = ['belum_mulai', 'berjalan', 'selesai']

export const getAll = async (userId) => {
  if (userId) return kelasSayaRepository.findByUserId(userId)
  return kelasSayaRepository.findAll()
}

export const getById = async (id) => {
  const data = await kelasSayaRepository.findById(id)
  if (!data) throw new ApiError(404, 'Enrollment tidak ditemukan')
  return data
}

export const create = async (data) => {
  if (!data.user_id) throw new ApiError(400, 'User wajib dipilih')
  if (!data.kelas_id) throw new ApiError(400, 'Kelas wajib dipilih')
  return await kelasSayaRepository.create({
    user_id: data.user_id,
    kelas_id: data.kelas_id,
    status_progress: data.status_progress || 'belum_mulai',
  })
}

export const update = async (id, data) => {
  if (data.status_progress && !ALLOWED_STATUS.includes(data.status_progress)) {
    throw new ApiError(400, 'Status harus salah satu: belum_mulai, berjalan, selesai')
  }
  const enrollment = await kelasSayaRepository.update(id, { status_progress: data.status_progress })
  if (!enrollment) throw new ApiError(404, 'Enrollment tidak ditemukan')
  return enrollment
}

export const destroy = async (id) => {
  const data = await kelasSayaRepository.destroy(id)
  if (!data) throw new ApiError(404, 'Enrollment tidak ditemukan')
  return data
}
