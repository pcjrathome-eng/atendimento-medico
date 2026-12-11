
const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcryptjs');
const { autenticar, autorizar } = require('../middleware/auth');

// Cadastro público: somente pacientes
router.post('/', async (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                erro: 'Nome, email e senha são obrigatórios.'
            });
        }

        if (senha.length < 6) {
            return res.status(400).json({
                erro: 'A senha deve ter no mínimo 6 caracteres.'
            });
        }

        const emailNormalizado = email.trim().toLowerCase();
        const senhaHash = await bcrypt.hash(senha, 10);

        const [resultado] = await db.execute(
            `INSERT INTO usuarios
             (nome, email, senha, perfil)
             VALUES (?, ?, ?, 'paciente')`,
            [nome.trim(), emailNormalizado, senhaHash]
        );

        res.status(201).json({
            mensagem: 'Paciente cadastrado com sucesso!',
            id: resultado.insertId
        });

    } catch (error) {
        console.error('Erro ao cadastrar paciente:', error.message);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                erro: 'E-mail ou CPF já cadastrado.'
            });
        }

        res.status(500).json({
            erro: 'Erro ao cadastrar paciente.'
        });
    }
});
// Cadastro de pacientes pela secretária
router.post('/secretaria', autenticar, autorizar('secretaria'), async (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                erro: 'Nome, email e senha são obrigatórios.'
            });
        }

        if (senha.length < 6) {
            return res.status(400).json({
                erro: 'A senha deve ter no mínimo 6 caracteres.'
            });
        }

        const emailNormalizado = email.trim().toLowerCase();
        const senhaHash = await bcrypt.hash(senha, 10);

        const [resultado] = await db.execute(
            `INSERT INTO usuarios
             (nome, email, senha, perfil)
             VALUES (?, ?, ?, 'paciente')`,
            [nome.trim(), emailNormalizado, senhaHash]
        );

        res.status(201).json({
            mensagem: 'Paciente cadastrado com sucesso!',
            id: resultado.insertId
        });

    } catch (error) {
        console.error('Erro ao cadastrar paciente:', error.message);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                erro: 'E-mail ou CPF já cadastrado.'
            });
        }

        res.status(500).json({
            erro: 'Erro ao cadastrar paciente.'
        });
    }
});
// Listar médicos disponíveis para agendamento
router.get('/medicos', autenticar, async (req, res) => {
    try {
        const [medicos] = await db.execute(
            `SELECT id, nome, crm, especialidade
             FROM usuarios
             WHERE perfil = 'medico'
             ORDER BY nome`
        );

        res.json(medicos);

    } catch (error) {
        console.error('Erro ao listar médicos:', error.message);

        res.status(500).json({
            erro: 'Erro ao listar médicos.'
        });
    }
});

// Listagem geral: somente secretária
router.get('/', autenticar, autorizar('secretaria'), async (req, res) => {
    try {
        const [usuarios] = await db.execute(
            `SELECT id, nome, email, perfil, crm, especialidade
             FROM usuarios
             ORDER BY nome`
        );

        res.json(usuarios);

    } catch (error) {
        console.error('Erro ao listar usuários:', error.message);

        res.status(500).json({
            erro: 'Erro ao listar usuários.'
        });
    }
});

module.exports = router;
