import * as tutorRepository from '../repositories/tutorRepository.js'
import ApiError from '../utils/ApiError.js'

export const getAll = async () => tutorRepository.findAll()

export const getById = async (id) => {
  const tutor = await tutorRepository.findById(id)
  if (!tutor) throw new ApiError(404, 'Tutor tidak ditemukan')
  return tutor
}

export const create = async (data) => {
  if (!data.nama || !data.nama.trim()) throw new ApiError(400, 'Nama wajib diisi')
  return await tutorRepository.create({ nama: data.nama.trim(), bio: data.bio, foto: data.foto })
}

export const update = async (id, data) => {
  if (!data.nama || !data.nama.trim()) throw new ApiError(400, 'Nama wajib diisi')
  const tutor = await tutorRepository.update(id, { nama: data.nama.trim(), bio: data.bio, foto: data.foto })
  if (!tutor) throw new ApiError(404, 'Tutor tidak ditemukan')
  return tutor
}

export const destroy = async (id) => {
  const tutor = await tutorRepository.destroy(id)
  if (!tutor) throw new ApiError(404, 'Tutor tidak ditemukan')
  return tutor
}
