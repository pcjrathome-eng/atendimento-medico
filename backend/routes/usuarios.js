
const express = require('express');
const router = express.Router();
const db = require('../db');

// Cadastrar usuário
router.post('/', async (req, res) => {
    try {
        const {
            nome,
            email,
            senha,
            perfil,
            crm,
            especialidade,
            cpf,
            telefone
        } = req.body;

        if (!nome || !email || !senha || !perfil) {
            return res.status(400).json({
                erro: 'Nome, email, senha e perfil são obrigatórios.'
            });
        }

        const [resultado] = await db.query(
            `INSERT INTO usuarios
            (nome, email, senha, perfil, crm, especialidade, cpf, telefone)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                nome,
                email,
                senha,
                perfil,
                crm || null,
                especialidade || null,
                cpf || null,
                telefone || null
            ]
        );

        res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso!',
            id: resultado.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao cadastrar usuário.',
            detalhe: error.message
        });
    }
});

// Listar usuários
router.get('/', async (req, res) => {
    try {
        const [usuarios] = await db.query(
            `SELECT id, nome, email, perfil, crm,
                    especialidade, cpf, telefone
             FROM usuarios`
        );

        res.json(usuarios);

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao listar usuários.'
        });
    }
});

module.exports = router;
