const { Sequelize } = require('sequelize')

// Conexão com o banco remoto (Supabase / PostgreSQL)
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: { require: true, rejectUnauthorized: false }
  }
})

module.exports = sequelize
