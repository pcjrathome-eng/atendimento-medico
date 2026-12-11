# Sistema de Atendimento Médico

## UNIFACISA — 2026.2

**Disciplina:** Criar Serviços Web com REST  
**Projeto:** Sistema de Atendimento Médico

## 1. Descrição do projeto

O Sistema de Atendimento Médico tem como objetivo facilitar o gerenciamento de pacientes, médicos e consultas médicas por meio de uma aplicação web integrada a uma API REST.

O projeto foi desenvolvido utilizando Node.js, Express, MySQL, React e TypeScript, com autenticação JWT e controle de acesso conforme o perfil do usuário.

## 2. Tecnologias utilizadas

### Backend
- Node.js
- Express
- MySQL
- mysql2
- JSON Web Token (JWT)
- bcryptjs
- dotenv

### Frontend
- React
- TypeScript
- Vite
- CSS

### Ferramentas
- Visual Studio Code
- Postman
- MySQL

## 3. Funcionalidades implementadas

### Autenticação e segurança
- Login com autenticação JWT.
- Senhas armazenadas com criptografia por hash.
- Controle de acesso por perfil.
- Proteção das rotas que exigem autenticação.

### Paciente
- Cadastro de pacientes.
- Login no sistema.
- Visualização das próprias consultas.
- Consulta dos médicos disponíveis.
- Agendamento de consultas.

### Médico
- Visualização da própria agenda.
- Identificação dos pacientes agendados.
- Atualização do status das consultas.
- Registro de observações.
- Cancelamento ou conclusão de consultas.

### Secretária
- Visualização de todas as consultas.
- Gerenciamento dos pacientes.
- Atualização do status das consultas.
- Acompanhamento dos agendamentos.

### Banco de dados
- Cadastro e relacionamento entre usuários e consultas.
- Integridade referencial por meio de chaves estrangeiras.
- Restrição de horários duplicados para o mesmo médico.
- Atualização automática dos registros de alteração.

## 4. Estrutura do projeto

```text
atendimento-medico/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── consultas.js
│   │   └── usuarios.js
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── banco/
│   ├── schema.sql
│   ├── diagrama.md
│   └── diagrama.png
├── documentacao/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
├── .gitignore
└── README.md
```

## 5. Como executar o projeto

### 5.1 Pré-requisitos

- Node.js e npm instalados.
- MySQL instalado e em execução.
- Banco de dados configurado.
- Visual Studio Code ou outro editor de código.

### 5.2 Configuração do banco de dados

Execute o arquivo `banco/schema.sql` no MySQL para criar a estrutura do banco de dados `atendimento_medico`.

### 5.3 Configuração do backend

Abra o terminal na pasta `backend`:

```bash
cd backend
npm install
```

Crie o arquivo `.env` dentro da pasta `backend`:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=atendimento_medico
JWT_SECRET=sua_chave_secreta
```

Substitua os valores de acordo com a configuração local do MySQL. Utilize uma chave secreta própria para o JWT.

Para iniciar o servidor:

```bash
node server.js
```

A API ficará disponível em:

`http://localhost:5000`

### 5.4 Configuração do frontend

Abra outro terminal na pasta `frontend`:

```bash
cd frontend
npm install
```

Crie o arquivo `.env` dentro da pasta `frontend`:

```env
VITE_API_URL=http://localhost:5000
```

Inicie a aplicação:

```bash
npm run dev
```

O endereço local será informado pelo Vite no terminal, normalmente:

`http://localhost:5173`

## 6. Principais rotas da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Verificar funcionamento da API |
| GET | `/teste-conexao` | Testar conexão com MySQL |
| POST | `/api/auth/login` | Autenticar usuário |
| POST | `/usuarios` | Cadastrar paciente |
| GET | `/usuarios` | Listar usuários (secretária) |
| GET | `/usuarios/medicos` | Listar médicos disponíveis (autenticado) |
| POST | `/consultas` | Cadastrar consulta (paciente ou secretária) |
| GET | `/consultas` | Listar consultas conforme o perfil |
| PATCH | `/consultas/:id` | Atualizar consulta (médico responsável ou secretária) |

As rotas protegidas exigem um token JWT válido no cabeçalho Authorization.

## 7. Regras de negócio

- O paciente pode agendar consultas somente para si mesmo.
- A secretária pode realizar agendamentos para pacientes.
- O médico visualiza somente as consultas vinculadas ao seu cadastro.
- A secretária pode visualizar todas as consultas.
- Somente o médico responsável ou a secretária podem atualizar uma consulta.
- Um médico não pode ter duas consultas no mesmo horário.
- Os status disponíveis são: `agendada`, `realizada` e `cancelada`.

## 8. Testes realizados

Foram realizados testes utilizando Postman e PowerShell, verificando:

- Funcionamento da API e conexão com MySQL.
- Autenticação e validação de tokens JWT.
- Controle de permissões por perfil.
- Cadastro e listagem de consultas.
- Bloqueio de agendamentos duplicados.
- Atualização de consultas pelo médico e pela secretária.
- Integração entre frontend, backend e banco de dados.

## 9. Equipe

**Rodrigo Fagner de Araújo Silva**  
**Paul Henry Collins Jr.**

UNIFACISA — 2026.2