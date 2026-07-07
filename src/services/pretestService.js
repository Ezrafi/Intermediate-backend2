import * as pretestRepository from '../repositories/pretestRepository.js'
import ApiError from '../utils/ApiError.js'

export const getAll = async (kelasId) => {
  if (kelasId) return pretestRepository.findByKelasId(kelasId)
  return pretestRepository.findAll()
}

export const getById = async (id) => {
  const pretest = await pretestRepository.findById(id)
  if (!pretest) throw new ApiError(404, 'Pretest tidak ditemukan')
  return pretest
}

export const create = async (data) => {
  if (!data.pertanyaan || !data.pertanyaan.trim()) throw new ApiError(400, 'Pertanyaan wajib diisi')
  if (!data.kelas_id) throw new ApiError(400, 'Kelas wajib dipilih')
  return await pretestRepository.create({
    kelas_id: data.kelas_id,
    pertanyaan: data.pertanyaan.trim(),
    pilihan_jawaban: data.pilihan_jawaban,
    kunci_jawaban: data.kunci_jawaban,
  })
}

export const update = async (id, data) => {
  if (!data.pertanyaan || !data.pertanyaan.trim()) throw new ApiError(400, 'Pertanyaan wajib diisi')
  const pretest = await pretestRepository.update(id, {
    kelas_id: data.kelas_id,
    pertanyaan: data.pertanyaan.trim(),
    pilihan_jawaban: data.pilihan_jawaban,
    kunci_jawaban: data.kunci_jawaban,
  })
  if (!pretest) throw new ApiError(404, 'Pretest tidak ditemukan')
  return pretest
}

export const destroy = async (id) => {
  const pretest = await pretestRepository.destroy(id)
  if (!pretest) throw new ApiError(404, 'Pretest tidak ditemukan')
  return pretest
}
