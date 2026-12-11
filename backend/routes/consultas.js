
const express = require('express');
const router = express.Router();
const db = require('../db');

// Cadastrar consulta
router.post('/', async (req, res) => {
    try {
        const { perfil, id: usuarioId } = req.usuario;

        const {
            paciente_id,
            medico_id,
            data_hora,
            observacoes
        } = req.body;

        // Somente paciente ou secretária podem agendar
        if (!['paciente', 'secretaria'].includes(perfil)) {
            return res.status(403).json({
                erro: 'Seu perfil não pode agendar consultas.'
            });
        }

        if (!medico_id || !data_hora) {
            return res.status(400).json({
                erro: 'Médico e data/hora são obrigatórios.'
            });
        }

        // Paciente só pode agendar para si mesmo
        const pacienteId = perfil === 'paciente'
            ? usuarioId
            : paciente_id;

        if (!pacienteId) {
            return res.status(400).json({
                erro: 'Informe o paciente.'
            });
        }

        // Verificar se o paciente existe e tem perfil correto
        const [pacientes] = await db.query(
            `SELECT id FROM usuarios
             WHERE id = ? AND perfil = 'paciente'`,
            [pacienteId]
        );

        if (pacientes.length === 0) {
            return res.status(404).json({
                erro: 'Paciente não encontrado.'
            });
        }

        // Verificar se o médico existe e tem perfil correto
        const [medicos] = await db.query(
            `SELECT id FROM usuarios
             WHERE id = ? AND perfil = 'medico'`,
            [medico_id]
        );

        if (medicos.length === 0) {
            return res.status(404).json({
                erro: 'Médico não encontrado.'
            });
        }

        const [resultado] = await db.query(
            `INSERT INTO consultas
             (paciente_id, medico_id, data_hora, observacoes)
             VALUES (?, ?, ?, ?)`,
            [
                pacienteId,
                medico_id,
                data_hora,
                observacoes || null
            ]
        );

        res.status(201).json({
            mensagem: 'Consulta cadastrada com sucesso!',
            id: resultado.insertId
        });

    } catch (error) {
        console.error('Erro ao cadastrar consulta:', error.message);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                erro: 'Este médico já possui uma consulta nesse horário.'
            });
        }

        res.status(500).json({
            erro: 'Erro ao cadastrar consulta.'
        });
    }
});

// Listar consultas de acordo com o perfil
router.get('/', async (req, res) => {
    try {
        const { perfil, id: usuarioId } = req.usuario;

        let filtro = '';
        let parametros = [];

        if (perfil === 'paciente') {
            filtro = 'WHERE c.paciente_id = ?';
            parametros = [usuarioId];

        } else if (perfil === 'medico') {
            filtro = 'WHERE c.medico_id = ?';
            parametros = [usuarioId];

        } else if (perfil !== 'secretaria') {
            return res.status(403).json({
                erro: 'Perfil sem permissão para consultar agendamentos.'
            });
        }

        const [consultas] = await db.query(
            `SELECT
                c.id,
                c.paciente_id,
                c.medico_id,
                p.nome AS paciente,
                m.nome AS medico,
                c.data_hora,
                c.status,
                c.observacoes
             FROM consultas c
             INNER JOIN usuarios p ON c.paciente_id = p.id
             INNER JOIN usuarios m ON c.medico_id = m.id
             ${filtro}
             ORDER BY c.data_hora`,
            parametros
        );

        res.json(consultas);

    } catch (error) {
        console.error('Erro ao listar consultas:', error.message);

        res.status(500).json({
            erro: 'Erro ao listar consultas.'
        });
    }
});

// Atualizar status e observações
router.patch('/:id', async (req, res) => {
    try {
        const { perfil, id: usuarioId } = req.usuario;
        const { status, observacoes } = req.body;
        const { id } = req.params;

        // Somente médico responsável ou secretária podem atualizar
        if (!['medico', 'secretaria'].includes(perfil)) {
            return res.status(403).json({
                erro: 'Você não tem permissão para alterar consultas.'
            });
        }

        if (!status && observacoes === undefined) {
            return res.status(400).json({
                erro: 'Informe o status ou as observações.'
            });
        }

        const statusValidos = ['agendada', 'realizada', 'cancelada'];

        if (status && !statusValidos.includes(status)) {
            return res.status(400).json({
                erro: 'Status inválido.'
            });
        }

        let filtro = 'WHERE id = ?';
        let parametros = [];

        if (perfil === 'medico') {
            filtro += ' AND medico_id = ?';
            parametros = [id, usuarioId];
        } else {
            parametros = [id];
        }

        const [resultado] = await db.query(
            `UPDATE consultas
             SET status = COALESCE(?, status),
                 observacoes = COALESCE(?, observacoes)
             ${filtro}`,
            [
                status || null,
                observacoes === undefined ? null : observacoes,
                ...parametros
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                erro: 'Consulta não encontrada ou sem permissão.'
            });
        }

        res.json({
            mensagem: 'Consulta atualizada com sucesso!'
        });

    } catch (error) {
        console.error('Erro ao atualizar consulta:', error.message);

        res.status(500).json({
            erro: 'Erro ao atualizar consulta.'
        });
    }
});

module.exports = router;
