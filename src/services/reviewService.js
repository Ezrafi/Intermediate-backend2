import * as reviewRepository from '../repositories/reviewRepository.js'
import ApiError from '../utils/ApiError.js'

export const getAll = async (kelasId) => {
  if (kelasId) return reviewRepository.findByKelasId(kelasId)
  return reviewRepository.findAll()
}

export const getById = async (id) => {
  const review = await reviewRepository.findById(id)
  if (!review) throw new ApiError(404, 'Review tidak ditemukan')
  return review
}

export const create = async (data) => {
  if (!data.user_id) throw new ApiError(400, 'User wajib dipilih')
  if (!data.kelas_id) throw new ApiError(400, 'Kelas wajib dipilih')
  if (!data.rating || data.rating < 1 || data.rating > 5) {
    throw new ApiError(400, 'Rating harus antara 1-5')
  }
  return await reviewRepository.create({
    user_id: data.user_id,
    kelas_id: data.kelas_id,
    rating: data.rating,
    komentar: data.komentar,
  })
}

export const update = async (id, data) => {
  if (data.rating && (data.rating < 1 || data.rating > 5)) {
    throw new ApiError(400, 'Rating harus antara 1-5')
  }
  const review = await reviewRepository.update(id, { rating: data.rating, komentar: data.komentar })
  if (!review) throw new ApiError(404, 'Review tidak ditemukan')
  return review
}

export const destroy = async (id) => {
  const review = await reviewRepository.destroy(id)
  if (!review) throw new ApiError(404, 'Review tidak ditemukan')
  return review
}
