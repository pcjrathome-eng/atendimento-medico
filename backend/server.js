
const express = require('express');
const cors = require('cors');
const db = require('./db');
const usuariosRoutes = require('./routes/usuarios');
const consultasRoutes = require('./routes/consultas');
require('dotenv').config();

const app = express();

// Middlewares básicos
app.use(cors());
app.use(express.json());
app.use('/usuarios', usuariosRoutes);
app.use('/consultas', consultasRoutes);

// Rota inicial
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API de Atendimento Médico funcionando!'
    });
});

// Teste de conexão com MySQL
app.get('/teste-conexao', async (req, res) => {
    try {
        await db.query('SELECT 1');

        res.json({
            mensagem: 'Conexão com MySQL realizada com sucesso!'
        });
    } catch (error) {
        console.error('Erro MySQL:', error.message);

        res.status(500).json({
            erro: 'Falha na conexão com o banco de dados.'
        });
    }
});

// Inicialização do servidor
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
process.on('uncaughtException', (err) => {
    console.error('Erro inesperado:', err);
});

process.on('unhandledRejection', (err) => {
    console.error('Erro de promessa:', err);
});