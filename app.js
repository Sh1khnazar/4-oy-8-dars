require('dotenv').config()
const express = require('express')
const app = express()

app.use(express.json())

app.use('/auth', require('./routes/auth.routes'))
app.use('/products', require('./routes/product.routes'))

app.get('/', (req, res) => {
	res.send('API ishlayapti.')
})

module.exports = app
