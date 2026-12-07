const bcrypt = require('bcryptjs')
const { Usuario } = require('../models/relacionamentos')
const campi = require('../utils/campi')

const telaLogin = (req, res) => {
  if (req.session.usuario) {
    return res.redirect('/demandas')
  }
  res.render('login')
}
const login = async (req, res) => {
  const { email, senha } = req.body

  const usuario = await Usuario.findOne({ where: { email } })
  const senhaCorreta = usuario && await bcrypt.compare(senha, usuario.senha)

  if (!senhaCorreta) {
    return res.render('login', { erro: 'E-mail ou senha inválidos', email })
  }

  req.session.usuario = {
    id: usuario.id,
    nome: usuario.nome,
    perfil: usuario.perfil
  }

  res.redirect('/demandas')
}

const telaCadastro = (req, res) => {
  res.render('cadastro', { campi })
}

const cadastrar = async (req, res) => {
  const { nome, email, senha, matricula, campus } = req.body

  try {
    await Usuario.create({
      nome,
      email,
      senha: await bcrypt.hash(senha, 10),
      matricula,
      campus,
      perfil: 'doador'
    })

    res.redirect('/login')
  } catch (erro) {
    if (erro.name === 'SequelizeUniqueConstraintError') {
      return res.render('cadastro', { campi, usuario: req.body, erro: 'Este e-mail já está cadastrado' })
    }
    throw erro
  }
}
const logout = (req, res) => {
  req.session.destroy(() => res.redirect('/login'))
}

module.exports = { telaLogin, login, telaCadastro, cadastrar, logout }
