# Frontend — Sistema de Atendimento Médico

## UNIFACISA — 2026.2

Interface web desenvolvida para o Sistema de Atendimento Médico, utilizando React, TypeScript e Vite.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- CSS
- Fetch API para comunicação com o backend REST

## Funcionalidades

### Autenticação
- Login de usuários.
- Armazenamento da sessão e do token JWT.
- Controle de acesso conforme o perfil.

### Paciente
- Cadastro de pacientes.
- Visualização das próprias consultas.
- Consulta de médicos disponíveis.
- Agendamento de consultas.

### Médico
- Visualização da própria agenda.
- Atualização do status das consultas.
- Registro de observações.

### Secretária
- Visualização de todas as consultas.
- Gerenciamento de pacientes.
- Atualização dos agendamentos.

## Como executar

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar a API

Criar o arquivo `.env` na pasta `frontend`:

```env
VITE_API_URL=http://localhost:5000
```

### 3. Iniciar o frontend

```bash
npm run dev
```

O Vite exibirá o endereço local para acessar a aplicação.

## Integração

O frontend consome a API REST desenvolvida em Node.js e Express, conectada ao banco de dados MySQL.

O backend deve estar em execução para que as funcionalidades de autenticação, cadastro e gerenciamento de consultas funcionem corretamente.

## Equipe

- Rodrigo Fagner de Araújo Silva
- Paul Henry Collins Jr.

**UNIFACISA — 2026.2**