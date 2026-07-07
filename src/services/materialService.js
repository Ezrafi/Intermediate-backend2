import * as materialRepository from '../repositories/materialRepository.js'
import ApiError from '../utils/ApiError.js'

const ALLOWED_TIPE = ['rangkuman', 'video', 'quiz']

export const getAll = async (modulId) => {
  if (modulId) return materialRepository.findByModulId(modulId)
  return materialRepository.findAll()
}

export const getById = async (id) => {
  const material = await materialRepository.findById(id)
  if (!material) throw new ApiError(404, 'Material tidak ditemukan')
  return material
}

export const create = async (data) => {
  if (!data.judul || !data.judul.trim()) throw new ApiError(400, 'Judul wajib diisi')
  if (!data.modul_id) throw new ApiError(400, 'Modul wajib dipilih')
  if (!data.tipe || !ALLOWED_TIPE.includes(data.tipe)) {
    throw new ApiError(400, 'Tipe harus salah satu: rangkuman, video, quiz')
  }
  return await materialRepository.create({
    modul_id: data.modul_id,
    tipe: data.tipe,
    judul: data.judul.trim(),
    konten_url: data.konten_url,
    urutan: data.urutan || 1,
  })
}

export const update = async (id, data) => {
  if (!data.judul || !data.judul.trim()) throw new ApiError(400, 'Judul wajib diisi')
  if (data.tipe && !ALLOWED_TIPE.includes(data.tipe)) {
    throw new ApiError(400, 'Tipe harus salah satu: rangkuman, video, quiz')
  }
  const material = await materialRepository.update(id, {
    modul_id: data.modul_id,
    tipe: data.tipe,
    judul: data.judul.trim(),
    konten_url: data.konten_url,
    urutan: data.urutan,
  })
  if (!material) throw new ApiError(404, 'Material tidak ditemukan')
  return material
}

export const destroy = async (id) => {
  const material = await materialRepository.destroy(id)
  if (!material) throw new ApiError(404, 'Material tidak ditemukan')
  return material
}
