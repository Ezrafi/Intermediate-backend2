import { Router } from 'express'
import * as kategoriKelasController from './controllers/kategoriKelasController.js'
import * as userController from './controllers/userController.js'
import * as tutorController from './controllers/tutorController.js'
import * as produkKelasController from './controllers/produkKelasController.js'
import * as modulKelasController from './controllers/modulKelasController.js'
import * as materialController from './controllers/materialController.js'
import * as pretestController from './controllers/pretestController.js'
import * as kelasSayaController from './controllers/kelasSayaController.js'
import * as orderController from './controllers/orderController.js'
import * as orderDetailController from './controllers/orderDetailController.js'
import * as pembayaranController from './controllers/pembayaranController.js'
import * as reviewController from './controllers/reviewController.js'

const router = Router()

router.get('/api/kategori-kelas', kategoriKelasController.getAll)
router.get('/api/kategori-kelas/:id', kategoriKelasController.getById)
router.post('/api/kategori-kelas', kategoriKelasController.create)
router.put('/api/kategori-kelas/:id', kategoriKelasController.update)
router.delete('/api/kategori-kelas/:id', kategoriKelasController.destroy)

router.get('/api/users', userController.getAll)
router.get('/api/users/:id', userController.getById)
router.post('/api/users', userController.create)
router.put('/api/users/:id', userController.update)
router.delete('/api/users/:id', userController.destroy)

router.get('/api/tutors', tutorController.getAll)
router.get('/api/tutors/:id', tutorController.getById)
router.post('/api/tutors', tutorController.create)
router.put('/api/tutors/:id', tutorController.update)
router.delete('/api/tutors/:id', tutorController.destroy)

router.get('/api/produk-kelas', produkKelasController.getAll)
router.get('/api/produk-kelas/:id', produkKelasController.getById)
router.post('/api/produk-kelas', produkKelasController.create)
router.put('/api/produk-kelas/:id', produkKelasController.update)
router.delete('/api/produk-kelas/:id', produkKelasController.destroy)

router.get('/api/modul-kelas', modulKelasController.getAll)
router.get('/api/modul-kelas/:id', modulKelasController.getById)
router.post('/api/modul-kelas', modulKelasController.create)
router.put('/api/modul-kelas/:id', modulKelasController.update)
router.delete('/api/modul-kelas/:id', modulKelasController.destroy)

router.get('/api/material', materialController.getAll)
router.get('/api/material/:id', materialController.getById)
router.post('/api/material', materialController.create)
router.put('/api/material/:id', materialController.update)
router.delete('/api/material/:id', materialController.destroy)

router.get('/api/pretest', pretestController.getAll)
router.get('/api/pretest/:id', pretestController.getById)
router.post('/api/pretest', pretestController.create)
router.put('/api/pretest/:id', pretestController.update)
router.delete('/api/pretest/:id', pretestController.destroy)

router.get('/api/kelas-saya', kelasSayaController.getAll)
router.get('/api/kelas-saya/:id', kelasSayaController.getById)
router.post('/api/kelas-saya', kelasSayaController.create)
router.put('/api/kelas-saya/:id', kelasSayaController.update)
router.delete('/api/kelas-saya/:id', kelasSayaController.destroy)

router.get('/api/orders', orderController.getAll)
router.get('/api/orders/:id', orderController.getById)
router.post('/api/orders', orderController.create)
router.put('/api/orders/:id', orderController.update)
router.delete('/api/orders/:id', orderController.destroy)

router.get('/api/order-detail', orderDetailController.getAll)
router.get('/api/order-detail/:id', orderDetailController.getById)
router.post('/api/order-detail', orderDetailController.create)
router.put('/api/order-detail/:id', orderDetailController.update)
router.delete('/api/order-detail/:id', orderDetailController.destroy)

router.get('/api/pembayaran', pembayaranController.getAll)
router.get('/api/pembayaran/:id', pembayaranController.getById)
router.post('/api/pembayaran', pembayaranController.create)
router.put('/api/pembayaran/:id', pembayaranController.update)
router.delete('/api/pembayaran/:id', pembayaranController.destroy)

router.get('/api/review', reviewController.getAll)
router.get('/api/review/:id', reviewController.getById)
router.post('/api/review', reviewController.create)
router.put('/api/review/:id', reviewController.update)
router.delete('/api/review/:id', reviewController.destroy)

export default router
