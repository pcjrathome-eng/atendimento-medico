
# Sistema de Atendimento Médico

## UNIFACISA — 2026.2

**Disciplina:** Criar Serviços Web com REST  
**Entrega:** 1ª entrega — Backend conectado ao banco de dados MySQL

## Descrição do projeto

O Sistema de Atendimento Médico tem como objetivo gerenciar usuários e consultas médicas por meio de uma API REST desenvolvida com Node.js, Express e MySQL.

Nesta primeira entrega, foram implementadas funcionalidades de cadastro e listagem de usuários, cadastro e listagem de consultas médicas, além da atualização do status e das observações das consultas.

## Tecnologias utilizadas

- Node.js
- Express
- MySQL
- mysql2
- Postman
- Visual Studio Code

## Funcionalidades implementadas

### Usuários

- Cadastro de usuários.
- Listagem de usuários.

### Consultas médicas

- Cadastro de consultas.
- Listagem de consultas com identificação do paciente e do médico.
- Atualização do status e das observações da consulta.

## Estrutura do projeto

```text
atendimento-medico/
├── backend/
│   ├── routes/
│   │   ├── usuarios.js
│   │   └── consultas.js
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── banco/
│   ├── schema.sql
│   ├── diagrama.md
│   └── diagrama.png
├── documentacao/
│   └── README.md
└── .gitignore
```

## Como executar o projeto

### 1. Pré-requisitos

- Node.js instalado.
- MySQL instalado e em execução.
- Banco de dados `atendimento_medico` criado.

### 2. Configurar o banco de dados

Execute o arquivo `banco/schema.sql` no MySQL.

### 3. Configurar o backend

Entre na pasta `backend` e instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` dentro da pasta `backend`, utilizando as seguintes configurações:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=atendimento_medico
```

Substitua `sua_senha` pela senha local do MySQL.

### 4. Iniciar a API

Dentro da pasta `backend`, execute:

```bash
node server.js
```

O servidor será iniciado na porta 5000.

## Principais rotas da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Verificar funcionamento da API |
| GET | `/teste-conexao` | Testar conexão com MySQL |
| POST | `/usuarios` | Cadastrar usuário |
| GET | `/usuarios` | Listar usuários |
| POST | `/consultas` | Cadastrar consulta |
| GET | `/consultas` | Listar consultas |
| PATCH | `/consultas/:id` | Atualizar consulta |

## Testes

As rotas foram testadas utilizando o Postman, com confirmação das operações de cadastro, consulta e atualização dos dados no MySQL.

## Equipe

**Rodrigo Fagner de Araújo Silva**  
**Paul Henry Collins Jr.**

UNIFACISA — 2026.2
