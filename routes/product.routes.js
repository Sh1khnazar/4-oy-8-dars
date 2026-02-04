const express = require('express')
const router = express.Router()
const productCtrl = require('../controllers/product.controller')
const checkRole = require('../utils/checkRole')

router.get('/', productCtrl.getAllProducts)
router.get('/:id', productCtrl.getOneProduct)

router.post('/', checkRole(['admin', 'superadmin']), productCtrl.createProduct)
router.put(
	'/:id',
	checkRole(['admin', 'superadmin']),
	productCtrl.updateProduct,
)
router.delete(
	'/:id',
	checkRole(['admin', 'superadmin']),
	productCtrl.deleteProduct,
)

module.exports = router
