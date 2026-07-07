import * as modulKelasRepository from '../repositories/modulKelasRepository.js'
import ApiError from '../utils/ApiError.js'

export const getAll = async (kelasId) => {
  if (kelasId) return modulKelasRepository.findByKelasId(kelasId)
  return modulKelasRepository.findAll()
}

export const getById = async (id) => {
  const modul = await modulKelasRepository.findById(id)
  if (!modul) throw new ApiError(404, 'Modul tidak ditemukan')
  return modul
}

export const create = async (data) => {
  if (!data.judul_modul || !data.judul_modul.trim()) throw new ApiError(400, 'Judul modul wajib diisi')
  if (!data.kelas_id) throw new ApiError(400, 'Kelas wajib dipilih')
  return await modulKelasRepository.create({
    kelas_id: data.kelas_id,
    judul_modul: data.judul_modul.trim(),
    urutan: data.urutan || 1,
  })
}

export const update = async (id, data) => {
  if (!data.judul_modul || !data.judul_modul.trim()) throw new ApiError(400, 'Judul modul wajib diisi')
  const modul = await modulKelasRepository.update(id, {
    kelas_id: data.kelas_id,
    judul_modul: data.judul_modul.trim(),
    urutan: data.urutan,
  })
  if (!modul) throw new ApiError(404, 'Modul tidak ditemukan')
  return modul
}

export const destroy = async (id) => {
  const modul = await modulKelasRepository.destroy(id)
  if (!modul) throw new ApiError(404, 'Modul tidak ditemukan')
  return modul
}
