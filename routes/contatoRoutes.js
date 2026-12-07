const express = require('express')
const router = express.Router()

const contatoController = require('../controllers/contatoController')


router.get('/', contatoController.listar)


router.get('/novo', contatoController.novoContato)


router.post('/criar', contatoController.criar)


router.get('/editar/:id', contatoController.editar)


router.post('/atualizar/:id', contatoController.atualizar)


router.post('/deletar/:id', contatoController.deletar)

module.exports = router
