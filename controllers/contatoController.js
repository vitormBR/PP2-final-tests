const { Op } = require('sequelize')
const { Contato, Usuario } = require('../models/relacionamentos')

const buscarUsuariosDisponiveis = async (idContatoAtual) => {
  const usuarios = await Usuario.findAll({
    include: { model: Contato, as: 'contato' }
  })

  return usuarios
    .filter(usuario => !usuario.contato || usuario.contato.id === idContatoAtual)
    .map(usuario => usuario.toJSON())
}

const listar = async (req, res) => {
  const { pesquisa } = req.query
  const where = {}

  if (pesquisa) {
    where.campus = {
      [Op.iLike]: `%${pesquisa}%`
    }
  }
  const contatos = await Contato.findAll({
    where,
    include: { model: Usuario, as: 'usuario' },
    order: [['id', 'ASC']]
  })
  res.render('contatos/index', {
    contatos: contatos.map(contato => contato.toJSON()),
    pesquisa
  })
}

const novoContato = async (req, res) => {
  const usuarios = await buscarUsuariosDisponiveis()
  res.render('contatos/novo', { usuarios })
}

const criar = async (req, res) => {
  const { campus, telefone, email, UsuarioId } = req.body

  await Contato.create({
    campus,
    telefone,
    email,
    UsuarioId: UsuarioId || null
  })

  res.redirect('/contatos')
}

const editar = async (req, res) => {
  const contato = await Contato.findByPk(req.params.id)

  if (!contato) {
    return res.redirect('/contatos')
  }

  const usuarios = await buscarUsuariosDisponiveis(contato.id)

  res.render('contatos/editar', {
    contato: contato.toJSON(),
    usuarios
  })
}

const atualizar = async (req, res) => {
  const { campus, telefone, email, UsuarioId } = req.body

  await Contato.update(
    { campus, telefone, email, UsuarioId: UsuarioId || null },
    { where: { id: req.params.id } }
  )

  res.redirect('/contatos')
}

const deletar = async (req, res) => {
  await Contato.destroy({
    where: { id: req.params.id }
  })

  res.redirect('/contatos')
}
module.exports = {
  listar,
  novoContato,
  criar,
  editar,
  atualizar,
  deletar
}
