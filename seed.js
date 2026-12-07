require('dotenv').config()
const bcrypt = require('bcryptjs')
const { sequelize, Usuario } = require('./models/relacionamentos')

async function popularBanco() {
  await sequelize.sync()

  await Usuario.findOrCreate({
    where: { email: 'admin@ifpe.edu.br' },
    defaults: {
      nome: 'Admin',
      matricula: '0001',
      campus: 'Recife',
      senha: await bcrypt.hash('HAVANAPP2', 10),
      perfil: 'admin'
    }
  })

  console.log('Banco populado! Login: admin@ifpe.edu.br / HAVANAPP2')
  process.exit()
}

popularBanco()
