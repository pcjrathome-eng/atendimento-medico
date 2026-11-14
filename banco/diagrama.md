
# Diagrama Entidade-Relacionamento
## Sistema de Atendimento Médico

```mermaid
erDiagram
    direction LR

    USUARIOS ||--o{ CONSULTAS : "paciente_id"
    USUARIOS ||--o{ CONSULTAS : "medico_id"

    USUARIOS {
        int id PK
        varchar nome
        varchar email UK
        varchar senha
        enum perfil
        varchar crm
        varchar especialidade
        char cpf UK
        varchar telefone
        datetime criado_em
        datetime atualizado_em
    }

    CONSULTAS {
        int id PK
        int paciente_id FK
        int medico_id FK
        datetime data_hora
        enum status
        text observacoes
        datetime criado_em
        datetime atualizado_em
    }
```
