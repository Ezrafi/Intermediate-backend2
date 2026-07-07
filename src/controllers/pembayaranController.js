import * as pembayaranService from '../services/pembayaranService.js'

export const getAll = async (req, res, next) => {
  try {
    const data = await pembayaranService.getAll(req.query.order_id)
    res.json({ success: true, data })
  } catch (err) { next(err) }
}

export const getById = async (req, res, next) => {
  try {
    const data = await pembayaranService.getById(Number(req.params.id))
    res.json({ success: true, data })
  } catch (err) { next(err) }
}

export const create = async (req, res, next) => {
  try {
    const data = await pembayaranService.create(req.body)
    res.status(201).json({ success: true, data })
  } catch (err) { next(err) }
}

export const update = async (req, res, next) => {
  try {
    const data = await pembayaranService.update(Number(req.params.id), req.body)
    res.json({ success: true, data })
  } catch (err) { next(err) }
}

export const destroy = async (req, res, next) => {
  try {
    await pembayaranService.destroy(Number(req.params.id))
    res.json({ success: true, message: 'Data berhasil dihapus' })
  } catch (err) { next(err) }
}
