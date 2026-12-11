
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const db = require('./db');

const usuariosRoutes = require('./routes/usuarios');
const consultasRoutes = require('./routes/consultas');
const authRoutes = require('./routes/auth');

const { autenticar } = require('./middleware/auth');

const app = express();

app.use(cors());
app.use(express.json());

// Login público
app.use('/api/auth', authRoutes);

// Cadastro e listagem de usuários
app.use('/usuarios', usuariosRoutes);

// Consultas exigem autenticação
app.use('/consultas', autenticar, consultasRoutes);

// Rota inicial
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API de Atendimento Médico funcionando!'
    });
});

// Teste de conexão MySQL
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
