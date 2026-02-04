const { v4: uuid } = require('uuid')
const { readData, writeData } = require('../utils/fs')

const FILE_NAME = 'products.json'

const getAllProducts = (req, res) => {
	const products = readData(FILE_NAME)
	res.json(products)
}

const getOneProduct = (req, res) => {
	const products = readData(FILE_NAME)
	const product = products.find(p => p.id === req.params.id)
	if (!product) {
		return res.status(404).json({ message: 'Mahsulot topilmadi' })
	}
	res.json(product)
}

const createProduct = (req, res) => {
	const products = readData(FILE_NAME)
	const { name, price, category } = req.body

	if (!name || !price) {
		return res.status(400).json({ message: 'Name va price majburiy' })
	}

	const newProduct = {
		id: uuid(),
		name,
		price,
		category: category || 'Boshqa',
	}

	products.push(newProduct)
	writeData(FILE_NAME, products)
	res.status(201).json(newProduct)
}

const updateProduct = (req, res) => {
	const products = readData(FILE_NAME)
	const product = products.find(p => p.id === req.params.id)

	if (!product) {
		return res.status(404).json({ message: 'Mahsulot topilmadi' })
	}

	const { name, price, category } = req.body
	if (name) product.name = name
	if (price) product.price = price
	if (category) product.category = category

	writeData(FILE_NAME, products)
	res.json(product)
}

const deleteProduct = (req, res) => {
	const products = readData(FILE_NAME)
	const index = products.findIndex(p => p.id === req.params.id)

	if (index === -1) {
		return res.status(404).json({ message: 'Mahsulot topilmadi' })
	}

	products.splice(index, 1)
	writeData(FILE_NAME, products)
	res.json({ message: 'Mahsulot o‘chirildi' })
}

module.exports = {
	getAllProducts,
	getOneProduct,
	createProduct,
	updateProduct,
	deleteProduct,
}
