const express = require('express')
const cors = require('cors')
const router = express.Router()
const { Demanda, Usuario } = require('../models/relacionamentos')


router.use(cors({ origin: process.env.URL_REACT || 'http://localhost:5173' }))


router.get('/demandas', async (req, res) => {
  const demandas = await Demanda.findAll({
    include: [
      { model: Usuario, as: 'solicitante', attributes: ['nome'] },
      { model: Usuario, as: 'apoiadores', attributes: ['id'], through: { attributes: [] } }
    ],
    order: [['id', 'ASC']]
  })

  res.json(demandas)
})

module.exports = router
