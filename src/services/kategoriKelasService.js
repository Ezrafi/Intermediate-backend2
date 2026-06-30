import * as kategoriKelasRepository from '../repositories/kategoriKelasRepository.js'
import ApiError from '../utils/ApiError.js'

export const getAll = async () => {
  return await kategoriKelasRepository.findAll()
}

export const getById = async (id) => {
  const kategori = await kategoriKelasRepository.findById(id)
  if (!kategori) throw new ApiError(404, 'Kategori kelas tidak ditemukan')
  return kategori
}

export const create = async (data) => {
  if (!data.nama_kategori || !data.nama_kategori.trim()) {
    throw new ApiError(400, 'Nama kategori wajib diisi')
  }
  return await kategoriKelasRepository.create({ nama_kategori: data.nama_kategori.trim() })
}

export const update = async (id, data) => {
  if (!data.nama_kategori || !data.nama_kategori.trim()) {
    throw new ApiError(400, 'Nama kategori wajib diisi')
  }
  const kategori = await kategoriKelasRepository.update(id, { nama_kategori: data.nama_kategori.trim() })
  if (!kategori) throw new ApiError(404, 'Kategori kelas tidak ditemukan')
  return kategori
}

export const destroy = async (id) => {
  const kategori = await kategoriKelasRepository.destroy(id)
  if (!kategori) throw new ApiError(404, 'Kategori kelas tidak ditemukan')
  return kategori
}
