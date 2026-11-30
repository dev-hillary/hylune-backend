# Hylune — Back-end

API REST desenvolvida para o Hylune, um projeto acadêmico Full Stack de gerenciamento de tarefas.

## Sobre o projeto

O Back-end do Hylune foi desenvolvido com Node.js e Express, sendo responsável pelo gerenciamento das tarefas, processamento das requisições HTTP e integração com o banco de dados Supabase (PostgreSQL).

A API permite realizar operações CRUD, possibilitando a criação, consulta, atualização e exclusão de tarefas, mantendo os dados persistidos no banco de dados.

## Tecnologias utilizadas

- **Node.js** — ambiente de execução JavaScript.
- **Express** — estrutura utilizada para criação e gerenciamento da API.
- **Supabase** — integração com o banco de dados.
- **PostgreSQL** — banco de dados relacional.
- **CORS** — configuração de comunicação entre aplicações.
- **Dotenv** — gerenciamento de variáveis de ambiente.
- **GitHub** — versionamento de código.
- **GitHub Codespaces** — ambiente de desenvolvimento.
- **Vercel** — hospedagem da API.

## Rotas da API

| Método | Endpoint | Funcionalidade |
|---|---|---|
| GET | `/` | Verificar funcionamento da API |
| GET | `/api/tasks` | Listar todas as tarefas |
| POST | `/api/tasks` | Criar uma nova tarefa |
| PUT | `/api/tasks/:id` | Atualizar uma tarefa |
| DELETE | `/api/tasks/:id` | Excluir uma tarefa |

## Funcionalidades

- Listagem de tarefas armazenadas no banco de dados.
- Criação de tarefas.
- Atualização de informações das tarefas.
- Marcação de tarefas como concluídas.
- Gerenciamento de favoritos.
- Exclusão de tarefas.
- Integração com Supabase.
- Persistência de dados.
- Comunicação com o Front-end por meio de requisições HTTP.

## Banco de dados

A API utiliza o Supabase com PostgreSQL para armazenamento das tarefas.

A conexão é realizada pelo Back-end utilizando a biblioteca `@supabase/supabase-js`, com credenciais configuradas por meio de variáveis de ambiente.

## Variáveis de ambiente

Para executar o projeto localmente, é necessário configurar um arquivo `.env` na raiz do projeto:

```env
SUPABASE_URL=sua_project_url
SUPABASE_KEY=sua_chave
PORT=3000
```

As credenciais devem ser preenchidas com os dados do projeto Supabase. O arquivo `.env` não deve ser enviado ao GitHub.

## Deploy

A API está hospedada na Vercel.

- **API publicada:** https://hylune-backend.vercel.app/

## Repositórios relacionados

- **Front-end:** https://github.com/dev-hillary/hylune-frontend
- **Back-end:** https://github.com/dev-hillary/hylune-backend

## Aplicação

- **Hylune:** https://hylune-frontend.vercel.app/

---

<p align="center">
  Back-end desenvolvido como parte de um projeto acadêmico de Desenvolvimento Full Stack.
</p>
