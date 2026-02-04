const express = require('express')
const router = express.Router()
const authCtrl = require('../controllers/auth.controller')
const checkRole = require('../utils/checkRole')

router.post('/login', authCtrl.login)

router.post('/create-admin', checkRole(['superadmin']), authCtrl.createAdmin)

module.exports = router
