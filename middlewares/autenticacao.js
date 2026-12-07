
const exigirLogin = (req, res, next) => {
  if (!req.session.usuario) {
    return res.redirect('/login')
  }
  next()
}

const exigirPerfil = (...perfisPermitidos) => (req, res, next) => {
  if (!perfisPermitidos.includes(req.session.usuario.perfil)) {
    return res.status(403).render('erro', {
      titulo: 'Acesso negado',
      mensagem: 'Você não tem permissão para acessar esta página.'
    })
  }
  next()
}

module.exports = { exigirLogin, exigirPerfil }
