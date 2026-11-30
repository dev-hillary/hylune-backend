# Hylune — Back-end

API REST desenvolvida para o projeto acadêmico Hylune, um organizador de tarefas com operações de criação, consulta, edição e exclusão de tarefas, utilizando Supabase para armazenamento de dados.

## Tecnologias

- Node.js
- Express
- Supabase
- PostgreSQL
- Vercel

## Funcionalidades

- Criar tarefas
- Listar tarefas
- Consultar tarefa por ID
- Editar tarefas
- Excluir tarefas
- Atualizar status de conclusão e favoritos

## Rotas da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Verificar funcionamento da API |
| GET | `/api/tasks` | Listar tarefas |
| GET | `/api/tasks/:id` | Consultar tarefa por ID |
| POST | `/api/tasks` | Criar tarefa |
| PUT | `/api/tasks/:id` | Editar tarefa |
| DELETE | `/api/tasks/:id` | Excluir tarefa |

## Banco de dados

O projeto utiliza Supabase com PostgreSQL para armazenar as tarefas.

## Deploy

**API:** https://hylune-backend.vercel.app/

## Repositórios relacionados

- [Front-end](https://github.com/dev-hillary/hylune-frontend)
- [Back-end](https://github.com/dev-hillary/hylune-backend)

---

Projeto acadêmico desenvolvido para fins educacionais.
