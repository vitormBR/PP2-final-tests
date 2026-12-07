const { Op } = require('sequelize')
const { Demanda, Usuario } = require('../models/relacionamentos')
const areas = require('../utils/areas')


const listar = async (req, res) => {
  const { area, busca } = req.query
  const where = {}
  if (area) where.area = area
  if (busca) where.titulo = { [Op.iLike]: `%${busca}%` }
  const demandas = await Demanda.findAll({
    where,
    include: [
      { model: Usuario, as: 'solicitante', attributes: ['id', 'nome'] },
      { model: Usuario, as: 'apoiadores', attributes: ['id', 'nome'], through: { attributes: [] } }
    ],
    order: [['id', 'DESC']]
  })
  const idUsuarioLogado = req.session.usuario.id
  res.render('demandas/index', {
    demandas: demandas.map(demanda => {
      const dados = demanda.toJSON()
      dados.totalApoiadores = dados.apoiadores.length
      dados.jaApoiou = dados.apoiadores.some(apoiador => apoiador.id === idUsuarioLogado)
      return dados
    }),
    areas,
    area,
    busca
  })
}

const novaDemanda = (req, res) => {
  res.render('demandas/nova', { areas })
}

const criar = async (req, res) => {
  const { titulo, area, campus, descricao, itens } = req.body
  await Demanda.create({ titulo, area, campus, descricao, itens, UsuarioId: req.session.usuario.id })
  res.redirect('/demandas')
}

const editar = async (req, res) => {
  const demanda = await Demanda.findByPk(req.params.id)
  if (!demanda) {
    return res.redirect('/demandas')
  }
  res.render('demandas/editar', { demanda: demanda.toJSON(), areas })
}

const atualizar = async (req, res) => {
  const { titulo, area, campus, descricao, itens, status } = req.body
  await Demanda.update({ titulo, area, campus, descricao, itens, status }, { where: { id: req.params.id } })
  res.redirect('/demandas')
}

const deletar = async (req, res) => {
  await Demanda.destroy({ where: { id: req.params.id } })
  res.redirect('/demandas')
}

const apoiar = async (req, res) => {
  const demanda = await Demanda.findByPk(req.params.id)

  if (demanda) {
    await demanda.addApoiador(req.session.usuario.id)
  }

  res.redirect('/demandas')
}

const desapoiar = async (req, res) => {
  const demanda = await Demanda.findByPk(req.params.id)

  if (demanda) {
    await demanda.removeApoiador(req.session.usuario.id)
  }

  res.redirect('/demandas')
}

module.exports = { listar, novaDemanda, criar, editar, atualizar, deletar, apoiar, desapoiar }
