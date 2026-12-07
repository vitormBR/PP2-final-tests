const express = require('express')
const router = express.Router()
const { exigirPerfil } = require('../middlewares/autenticacao')
const { listar, novaDemanda, criar, editar, atualizar, deletar, apoiar, desapoiar } = require('../controllers/demandaController')


router.get('/', listar)
router.post('/apoiar/:id', apoiar)
router.post('/desapoiar/:id', desapoiar)


router.get('/nova', exigirPerfil('admin', 'gestor'), novaDemanda)
router.post('/criar', exigirPerfil('admin', 'gestor'), criar)
router.get('/editar/:id', exigirPerfil('admin', 'gestor'), editar)
router.post('/atualizar/:id', exigirPerfil('admin', 'gestor'), atualizar)
router.post('/deletar/:id', exigirPerfil('admin', 'gestor'), deletar)

module.exports = router
