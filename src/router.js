import { Router } from 'express'
import * as kategoriKelasController from './controllers/kategoriKelasController.js'

const router = Router()

router.get('/api/kategori-kelas', kategoriKelasController.getAll)
router.get('/api/kategori-kelas/:id', kategoriKelasController.getById)
router.post('/api/kategori-kelas', kategoriKelasController.create)
router.put('/api/kategori-kelas/:id', kategoriKelasController.update)
router.delete('/api/kategori-kelas/:id', kategoriKelasController.destroy)

export default router
