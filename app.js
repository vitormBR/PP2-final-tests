require('dotenv').config()
const express = require('express')
const session = require('express-session')
const { engine } = require('express-handlebars')
const path = require('path')
const { sequelize } = require('./models/relacionamentos') // carrega os models e as associações antes do sync
const { exigirLogin, exigirPerfil } = require('./middlewares/autenticacao')

const app = express()


app.engine('handlebars', engine({
  helpers: {
    eq: (a, b) => a === b,
    formatarData: (data) => new Date(data).toLocaleDateString('pt-BR')
  }
}))
app.set('view engine', 'handlebars')
app.set('views', './views')


app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 2 } 
}))


app.use((req, res, next) => {
  const usuario = req.session.usuario
  res.locals.usuarioLogado = usuario
  res.locals.ehAdmin = usuario?.perfil === 'admin'
  res.locals.podeGerenciar = ['admin', 'gestor'].includes(usuario?.perfil)
  next()
})


async function conectarComBanco() {
    try {
        await sequelize.sync()
        console.log('Conexão com o banco estabelecida com sucesso!')
    } catch (erro) {
        console.error('Erro ao conectar com o banco:', erro)
    }
};
conectarComBanco();


const apiRoutes = require('./routes/apiRoutes')
const authRoutes = require('./routes/authRoutes')

app.use('/api', apiRoutes)
app.use('/', authRoutes)


app.use(exigirLogin)

const demandasRoutes = require('./routes/demandas')
const contatoRoutes = require('./routes/contatoRoutes')
const usuarioRoutes = require('./routes/usuarioRoutes')

app.use('/demandas', demandasRoutes)
app.use('/contatos', exigirPerfil('admin', 'gestor'), contatoRoutes)
app.use('/usuarios', exigirPerfil('admin'), usuarioRoutes)

app.get('/', (req, res) => {
  res.redirect('/demandas')
})


app.use((erro, req, res, next) => {
  console.error(erro)
  res.status(500).render('erro', {
    titulo: 'Erro no servidor',
    mensagem: 'Algo deu errado. Tente novamente.'
  })
})

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000')
})
