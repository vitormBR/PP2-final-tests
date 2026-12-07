const sequelize = require('../config/db')
const Usuario = require('./Usuario')
const Demanda = require('./demanda')
const Contato = require('./Contato')


Usuario.hasOne(Contato, { as: 'contato', foreignKey: { name: 'UsuarioId', unique: true }, onDelete: 'CASCADE' })
Contato.belongsTo(Usuario, { as: 'usuario', foreignKey: { name: 'UsuarioId', unique: true } })

Usuario.hasMany(Demanda, { as: 'demandas', foreignKey: 'UsuarioId' })
Demanda.belongsTo(Usuario, { as: 'solicitante', foreignKey: 'UsuarioId' })

Demanda.belongsToMany(Usuario, {
  as: { singular: 'apoiador', plural: 'apoiadores' },
  through: 'DemandaApoio',
  foreignKey: 'DemandaId',
  otherKey: 'UsuarioId'
})
Usuario.belongsToMany(Demanda, {
  as: { singular: 'demandaApoiada', plural: 'demandasApoiadas' },
  through: 'DemandaApoio',
  foreignKey: 'UsuarioId',
  otherKey: 'DemandaId'
})

module.exports = { sequelize, Usuario, Demanda, Contato }
