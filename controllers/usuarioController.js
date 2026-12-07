const bcrypt = require('bcryptjs')
const { Usuario } = require('../models/relacionamentos')
const campi = require('../utils/campi')
const perfis = require('../utils/perfis')

const listar = async (req, res) => {

    const usuarios = await Usuario.findAll({
        order: [['id', 'ASC']],
        raw: true
    })

    res.render('listarUsuarios', { usuarios })

};

const cadastrar = (req, res) => {

    res.render('cadastrarUsuario', { campi, perfis })

};


const criar = async (req, res) => {

    const { nome, email, senha, matricula, campus, perfil } = req.body

    try {
        await Usuario.create({
            nome,
            email,
            senha: await bcrypt.hash(senha, 10),
            matricula,
            campus,
            perfil
        })

        res.redirect('/usuarios')
    } catch (erro) {
        if (erro.name === 'SequelizeUniqueConstraintError') {
            return res.render('cadastrarUsuario', {
                campi,
                perfis,
                usuario: req.body,
                erro: 'Este e-mail já está cadastrado'
            })
        }
        throw erro
    }

};


const editar = async (req, res) => {

    const usuario = await Usuario.findByPk(req.params.id)

    if (!usuario) {
        return res.redirect('/usuarios')
    }

    res.render('editarUsuario', {
        usuario: usuario.toJSON(),
        campi,
        perfis
    })

};


const atualizar = async (req, res) => {

    const { nome, email, senha, matricula, campus, perfil } = req.body

    const dadosAtualizados = { nome, email, matricula, campus, perfil }


    if (senha) {
        dadosAtualizados.senha = await bcrypt.hash(senha, 10)
    }

    await Usuario.update(dadosAtualizados, {
        where: {
            id: req.params.id
        }
    })

    res.redirect('/usuarios')

};


const deletar = async (req, res) => {
    if (Number(req.params.id) !== req.session.usuario.id) {
        await Usuario.destroy({
            where: {
                id: req.params.id
            }
        })
    }
    res.redirect('/usuarios')
};

module.exports = {
    listar,
    cadastrar,
    criar,
    editar,
    atualizar,
    deletar
};
