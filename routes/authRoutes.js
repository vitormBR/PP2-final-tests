const express = require('express')
const router = express.Router()
const { telaLogin, login, telaCadastro, cadastrar, logout } = require('../controllers/authController')

router.get('/login', telaLogin)
router.post('/login', login)
router.get('/cadastro', telaCadastro)
router.post('/cadastro', cadastrar)
router.post('/logout', logout)

module.exports = router
