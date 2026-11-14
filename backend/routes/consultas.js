
const express = require('express');
const router = express.Router();
const db = require('../db');

// Cadastrar consulta
router.post('/', async (req, res) => {
    try {
        const {
            paciente_id,
            medico_id,
            data_hora,
            observacoes
        } = req.body;

        if (!paciente_id || !medico_id || !data_hora) {
            return res.status(400).json({
                erro: 'Paciente, médico e data/hora são obrigatórios.'
            });
        }

        const [resultado] = await db.query(
            `INSERT INTO consultas
            (paciente_id, medico_id, data_hora, observacoes)
            VALUES (?, ?, ?, ?)`,
            [
                paciente_id,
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

        res.status(500).json({
            erro: 'Erro ao cadastrar consulta.',
            detalhe: error.message
        });
    }
});

// Listar consultas com nomes do paciente e do médico
router.get('/', async (req, res) => {
    try {
        const [consultas] = await db.query(
            `SELECT
                c.id,
                p.nome AS paciente,
                m.nome AS medico,
                c.data_hora,
                c.status,
                c.observacoes
             FROM consultas c
             INNER JOIN usuarios p ON c.paciente_id = p.id
             INNER JOIN usuarios m ON c.medico_id = m.id
             ORDER BY c.data_hora`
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
        const { status, observacoes } = req.body;
        const { id } = req.params;

        if (!status && observacoes === undefined) {
            return res.status(400).json({
                erro: 'Informe o status ou as observações.'
            });
        }

        const [resultado] = await db.query(
            `UPDATE consultas
             SET status = COALESCE(?, status),
                 observacoes = COALESCE(?, observacoes)
             WHERE id = ?`,
            [status || null, observacoes ?? null, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                erro: 'Consulta não encontrada.'
            });
        }

        res.json({
            mensagem: 'Consulta atualizada com sucesso!'
        });

    } catch (error) {
        console.error('Erro ao atualizar consulta:', error.message);

        res.status(500).json({
            erro: 'Erro ao atualizar consulta.',
            detalhe: error.message
        });
    }
});

module.exports = router;
