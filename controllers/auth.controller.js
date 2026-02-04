const { v4: uuid } = require('uuid')
const { readData, writeData } = require('../utils/fs')

const FILE_NAME = 'users.json'

const createAdmin = (req, res) => {
	const users = readData(FILE_NAME)
	const { username, password } = req.body

	if (!username || !password) {
		return res.status(400).json({ message: 'Username va password majburiy' })
	}

	const newAdmin = {
		id: uuid(),
		username,
		password,
		role: 'admin',
	}

	users.push(newAdmin)
	writeData(FILE_NAME, users)
	res
		.status(201)
		.json({ message: 'Yangi admin muvaffaqiyatli yaratildi', newAdmin })
}

const login = (req, res) => {
	const users = readData(FILE_NAME)
	const { username, password } = req.body
	const user = users.find(
		u => u.username === username && u.password === password,
	)

	if (!user) return res.status(401).json({ message: 'Login yoki parol xato' })

	res.json({ message: 'Xush kelibsiz', role: user.role })
}

module.exports = { createAdmin, login }
