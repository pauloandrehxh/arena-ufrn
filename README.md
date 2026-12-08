# Arena UFRN - Gestor de Reserva de Quadra

<p align="center">
  <strong>Sistema web para gerenciamento e reserva de quadras de areia da Universidade Federal do Rio Grande do Norte.</strong>
</p>

<p align="center">
  <a href="https://github.com/pauloandrehxh/arena-ufrn/actions/workflows/backend-ci.yaml">
    <img src="https://github.com/pauloandrehxh/arena-ufrn/actions/workflows/backend-ci.yaml/badge.svg" alt="CI/CD Arena UFRN">
  </a>
  <a href="https://labens.dct.ufrn.br/sonarqube/dashboard?id=arena-ufrn">
    <img src="https://labens.dct.ufrn.br/sonarqube/api/project_badges/measure?project=arena-ufrn&metric=alert_status" alt="Quality Gate Status">
  </a>
  <img src="https://img.shields.io/badge/Node.js-22%2B-green" alt="Node.js">
  <img src="https://img.shields.io/badge/pnpm-12.3.4-orange" alt="pnpm">
  <img src="https://img.shields.io/badge/PostgreSQL-16-336791" alt="PostgreSQL 16">
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=js,react,vite,tailwind,nodejs,express,prisma,postgres,docker,jest,selenium,git,github" alt="Tecnologias utilizadas">
</p>

## Navegação

- [Sobre o projeto](#sobre-o-projeto)
- [Executando o projeto](#executando-o-projeto)
- [API](#api)
- [Testes](#testes)
- [Cobertura de testes](#cobertura-de-testes)
- [Integração Contínua](#integração-contínua)
- [Arquitetura](#arquitetura)
- [Documentação](./docs/)
- [Roadmap](#roadmap)

## Sobre o projeto

O **Arena UFRN** é uma aplicação web desenvolvida para facilitar o gerenciamento e a reserva de quadras de areia da Universidade Federal do Rio Grande do Norte (UFRN).

O projeto está sendo desenvolvido como atividade acadêmica em dupla e tem como objetivo aplicar, na prática, conceitos de:

* desenvolvimento web full stack;
* APIs REST;
* arquitetura cliente-servidor;
* organização de backend em camadas;
* persistência de dados;
* modelagem de banco de dados;
* testes automatizados;
* controle de versão com Git e GitHub.

A proposta é permitir que alunos consultem quadras e disponibilidade em tempo real, realizem, reagendem e cancelem reservas com uso equitativo (até 2 horários por semana) e que gestores administrem o catálogo, usuários e a agenda completa através da plataforma.

## Documentação

A documentação complementar do projeto está disponível na pasta [`docs`](./docs/).

Consulte os documentos para mais detalhes sobre visão do projeto, decisões de desenvolvimento, requisitos e demais artefatos produzidos ao longo do projeto.

- [Visão do Projeto](./docs/visao.md)
- [Plano de Teste](./docs/plano_teste.md)
- [Índice da documentação e checklist P1](./docs/README.md)
- [User Stories e critérios de aceitação](./docs/user-stories.md)
- [Plano das seis iterações](./docs/plano_iteracoes.md)
- [Plano da Iteração 1](./docs/iteracoes/iteracao01.md)
- [Estado dos testes](./docs/estado_testes.md)
- [Relatório Técnico de DevOps, CI e CD (P5)](./docs/relatorio-ci-cd.md)

## 🛠️ Tecnologias

### Frontend

| Tecnologia   | Utilização                          |
| ------------ | ----------------------------------- |
| React        | Construção da interface             |
| Vite         | Ambiente de desenvolvimento e build |
| JavaScript   | Linguagem principal                 |
| Tailwind CSS | Estilização da aplicação            |

### Backend

| Tecnologia | Utilização                           |
| ---------- | ------------------------------------ |
| Node.js    | Ambiente de execução                 |
| Express    | Construção da API REST               |
| JavaScript | Linguagem principal                  |
| CORS       | Comunicação entre frontend e backend |

### Banco de dados

| Tecnologia     | Utilização                            |
| -------------- | ------------------------------------- |
| PostgreSQL 16  | Banco de dados relacional             |
| Prisma ORM 7   | Modelagem, migrations e acesso seguro |
| `pg` + Adapter | Driver oficial (`@prisma/adapter-pg`) |

### Autenticação e Segurança

| Tecnologia          | Utilização                                     |
| ------------------- | ---------------------------------------------- |
| JWT (`jose`)        | Sessão assinada em cookie `HttpOnly` + Bearer  |
| `node:crypto`       | Hash de senhas com `scrypt` e salt aleatório   |
| RBAC (`ALUNO`/`GESTOR`) | Rotas e páginas restritas (`/minhas-reservas`, `/admin`) |

### Testes e Qualidade

| Tecnologia | Utilização |
| ---------- | ---------- |
| Jest 30 | Testes de unidade, integração e cobertura LCOV |
| Supertest | Testes das rotas HTTP da API em memória |
| StrykerJS 10 | Testes de mutação no backend (`88,3%` de Mutation Score) |
| Selenium WebDriver | Testes de sistema End-to-End (E2E) com Firefox Headless |
| SonarQube (LABENS) | Análise estática e Quality Gate bloqueante no CI |
| ESLint 10 | Padronização e checagem estática do frontend |

### Ferramentas

| Ferramenta | Utilização               |
| ---------- | ------------------------ |
| Git        | Controle de versão       |
| GitHub     | Hospedagem e colaboração |
| pnpm       | Gerenciamento de pacotes |

## Arquitetura

O projeto utiliza uma arquitetura **cliente-servidor**.

```text
┌─────────────────────┐
│      Frontend       │
│   React + Vite      │
└──────────┬──────────┘
           │
           │ HTTP / JSON
           ▼
┌─────────────────────┐
│       Backend       │
│   Node + Express    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│     Prisma ORM 7    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│    PostgreSQL 16    │
└─────────────────────┘
```

### Arquitetura do backend

O backend é organizado em camadas com injeção de dependências (`createApp(prisma, { agora, jwtSecret })`) para separar responsabilidades e garantir alta testabilidade:

```text
Requisição HTTP
      │
      ▼
Middlewares (CORS / JWT / RBAC)
      │
      ▼
    Routes
      │
      ▼
 Controllers
      │
      ▼
   Services
      │
      ▼
 Prisma ORM 7
      │
      ▼
 PostgreSQL 16
```

Cada camada possui uma responsabilidade específica:

* **Routes:** definem os endpoints da API;
* **Controllers:** recebem as requisições e constroem as respostas HTTP;
* **Services:** concentram o acesso aos dados e regras da aplicação;
* **Prisma:** realiza a comunicação com o banco de dados.

Essa organização facilita a manutenção, expansão e criação de testes para o sistema.

## API

Por padrão, o backend é executado em:

```text
http://localhost:3000
```

### Geral

| Método | Endpoint    | Descrição                                           |
| ------ | ----------- | --------------------------------------------------- |
| GET    | `/`         | Verifica a API (ou entrega o build React em prod.)  |
| GET    | `/api/test` | Testa a comunicação com o backend                   |
| GET    | `/health`   | Health check do servidor e conectividade PostgreSQL |

### Autenticação

| Método | Endpoint             | Acesso        | Descrição                                          |
| ------ | -------------------- | ------------- | -------------------------------------------------- |
| POST   | `/api/auth/register` | Público       | Cadastra aluno (`scrypt`), emite cookie `HttpOnly` |
| POST   | `/api/auth/login`    | Público       | Autentica por e-mail ou matrícula e emite JWT      |
| GET    | `/api/auth/me`       | Autenticado   | Retorna dados do usuário autenticado               |
| POST   | `/api/auth/logout`   | Autenticado   | Encerra a sessão limpando o cookie `arena_token`   |

### Quadras e Disponibilidade

| Método | Endpoint                       | Acesso  | Descrição                                            |
| ------ | ------------------------------ | ------- | ---------------------------------------------------- |
| GET    | `/api/quadras`                 | Público | Lista todas as quadras                               |
| GET    | `/api/quadras/:id`             | Público | Busca uma quadra pelo ID                             |
| GET    | `/api/quadras/disponibilidade` | Público | Calcula ocupações e blocos livres (`08:00`–`22:00`)  |
| POST   | `/api/quadras`                 | GESTOR  | Cadastra uma nova quadra                             |
| PUT    | `/api/quadras/:id`             | GESTOR  | Atualiza dados de uma quadra                         |
| PATCH  | `/api/quadras/:id/status`      | GESTOR  | Coloca em manutenção ou reativa a quadra             |
| DELETE | `/api/quadras/:id`             | GESTOR  | Remove quadra sem reservas vinculadas (`409` se há)  |

### Usuários

| Método | Endpoint            | Acesso | Descrição                                      |
| ------ | ------------------- | ------ | ---------------------------------------------- |
| GET    | `/api/usuarios`     | GESTOR | Lista todos os usuários (sem `passwordHash`)   |
| GET    | `/api/usuarios/:id` | GESTOR | Busca um usuário pelo ID                       |
| POST   | `/api/usuarios`     | GESTOR | Cadastra um novo usuário                       |
| PUT    | `/api/usuarios/:id` | GESTOR | Atualiza dados, perfil ou situação ativa       |
| DELETE | `/api/usuarios/:id` | GESTOR | Remove usuário sem reservas vinculadas (`409`) |

### Exemplo de criação de usuário

```http
POST /api/usuarios
Content-Type: application/json
```

```json
{
  "name": "Paulo André",
  "email": "paulo@email.com",
  "registration": "202612345"
}
```

Exemplo de resposta:

```json
{
  "id": 1,
  "name": "Paulo André",
  "email": "paulo@email.com",
  "registration": "202612345",
  "active": true
}
```

### Reservas

| Método | Endpoint                         | Acesso           | Descrição                                      |
| ------ | -------------------------------- | ---------------- | ---------------------------------------------- |
| POST   | `/api/reservas`                  | Autenticado      | Cria reserva `ATIVA` (até 2 horários/semana)   |
| GET    | `/api/reservas/minhas`           | Autenticado      | Lista reservas do próprio usuário (com filtros)|
| GET    | `/api/reservas`                  | GESTOR           | Lista agenda geral (filtros quadra/status/data)|
| GET    | `/api/reservas/:id`              | Titular / GESTOR | Consulta reserva pelo ID                       |
| GET    | `/api/reservas/usuario/:usuarioId`| Titular / GESTOR | Lista reservas por usuário                     |
| GET    | `/api/reservas/quadra/:quadraId` | GESTOR           | Lista reservas por quadra                      |
| PUT    | `/api/reservas/:id`              | Titular / GESTOR | Reagenda reserva `ATIVA` futura                |
| PATCH  | `/api/reservas/:id/cancelamento` | Titular / GESTOR | Cancela logicamente e retorna a reserva (200)  |
| DELETE | `/api/reservas/:id`              | Titular / GESTOR | Cancela logicamente e retorna 204 (sem apagar) |

Contrato da criação (US01/US10): `usuarioId`/`quadraId` são inteiros JSON positivos;
`date` é `YYYY-MM-DD`; `startTime`/`endTime` são `HH:mm` válidos. Os horários são
interpretados em `America/Fortaleza`; início deve estar no futuro, inclusive no
dia atual. A criação fixa estado `ATIVA`, valida limite semanal de 2 horários por
usuário e verifica sobreposição na mesma transação usando `pg_advisory_xact_lock`
no PostgreSQL. Intervalos contíguos e reservas `CANCELADA` não bloqueiam novas
reservas. Todas as rotas de reserva exigem sessão autenticada (cookie `HttpOnly`
ou `Authorization: Bearer`) e respeitam RBAC (`ALUNO`/`GESTOR`).

```json
{
  "usuarioId": 1,
  "quadraId": 1,
  "date": "2099-10-10",
  "startTime": "14:00",
  "endTime": "15:00"
}
```

O exemplo usa uma data futura de teste, não uma reserva real.

Contrato de cancelamento (US03): apenas ATIVA com início futuro pode passar a
CANCELADA. Repetir cancelamento é idempotente, inclusive após o horário passar.
ID inválido retorna 400, inexistente 404, CONCLUIDA/já iniciada 409 e falha interna
500 genérico. PUT rejeita mudanças de estado/campos internos (400) e alterações
de CANCELADA/CONCLUIDA ou reserva já iniciada (409). DELETE não apaga mais registros.

## Executando o projeto

### Pré-requisitos

Antes de executar o projeto, tenha instalado:

* Git;
* Node.js 22.12 ou superior;
* pnpm 12;
* Docker Desktop (para subir o PostgreSQL 16 via `docker compose`) ou instância PostgreSQL 16 local.

Para verificar:

```bash
node --version
pnpm --version
docker --version
git --version
```

### 1. Clone o repositório e suba o PostgreSQL

```bash
git clone https://github.com/pauloandrehxh/arena-ufrn.git
cd arena-ufrn
docker compose up -d
```

### 2. Backend

Entre no diretório:

```bash
cd backend
```

Instale as dependências:

```bash
pnpm install
```

Configure o arquivo `.env` a partir de `.env.example`:

```env
DATABASE_URL="postgresql://arena:arena_dev_password@localhost:5432/arena_ufrn?schema=public"
TEST_DATABASE_URL="postgresql://arena:arena_dev_password@localhost:5432/arena_ufrn"
JWT_SECRET="altere-esta-chave-em-producao-com-32-ou-mais-caracteres"
CORS_ORIGINS="http://localhost:5173"
```

Gere o Prisma Client, aplique as migrations e popule o banco inicial (seed):

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

Credenciais criadas pelo seed em ambiente local:
- **Gestor (Painel Restrito `/admin`):** `gestor@ufrn.br` / `Arena@123`
- **Aluno demo (`/minhas-reservas`):** `aluno@ufrn.br` / `Arena@123`

Inicie o servidor:

```bash
pnpm dev
```

O backend ficará disponível em:

```text
http://localhost:3000
```

### 3. Frontend

Em outro terminal, entre no frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
pnpm install
```

Inicie o projeto:

```bash
pnpm dev
```

O Vite disponibilizará a aplicação normalmente em:

```text
http://localhost:5173
```

## Testes

O projeto utiliza uma estratégia multicamada de testes automatizados:

- **Unidade (`backend/tests/unit/`, 7 suítes):** Jest 30 com Mock Objects do Prisma/JWT e controle de relógio (`useFakeTimers` / injeção de `agora`).
- **Integração de módulos (`backend/tests/integration/`):** Supertest + Express + Prisma mockado (e diretório temporário em `static-app`).
- **Integração de persistência (`backend/tests/integration/`):** aplicação completa (`createApp`) contra **PostgreSQL 16 real** em schemas efêmeros isolados (`test_<uuid>` via `tests/helpers/banco-teste.js`), testando migrations, concorrência (`pg_advisory_xact_lock`), rollback com trigger PL/pgSQL, disponibilidade, RBAC e `/health`. Nenhuma suíte altera o banco de desenvolvimento.
- **Testes de Mutação (`backend/stryker.config.mjs`):** StrykerJS (`88,3%` de Mutation Score global e `91,5%` em `src/services/`).
- **Aceitação / QA (`backend/tests/acceptance/quadras.qa.js`):** runner independente com 13 cenários (`pnpm qa:quadras`).
- **Sistema / E2E (`frontend/e2e/home.e2e.test.js`):** Selenium WebDriver + Firefox Headless executando 5 fluxos completos (`pnpm --dir frontend test:e2e`).

### Executar todos os testes

Todos os comandos abaixo devem ser executados dentro de `backend/`:

```bash
cd backend
pnpm test
```

### Executar os testes em modo watch

```bash
pnpm test:watch
```

### Testes de Unidade

Os testes unitários verificam funcionalidades isoladas da aplicação.

No projeto, os services são testados diretamente e o Prisma é substituído por Mock Objects, evitando acesso ao banco de dados durante os testes.

Os testes unitários cobrem as principais operações do CRUD:

- inserção;
- consulta;
- atualização;
- exclusão.

Para executar:
```bash
pnpm test:unit
```

### Testes de Integração

Os testes de integração verificam o funcionamento conjunto das diferentes camadas do backend.

Diferentemente do teste unitário, que verifica uma funcionalidade de maneira isolada, o teste de integração exercita diversos componentes da aplicação através de requisições HTTP.

Para executar:
```bash
pnpm test:integration
```

### Cobertura de Testes

O Jest também é utilizado para calcular a cobertura do código.

Para gerar o relatório:

```bash
pnpm test:coverage
```

São analisadas métricas como:

- Statements;
- Branches;
- Functions;
- Lines.

O relatório LCOV é gerado em: `backend/coverage/lcov.info`

Esse arquivo também é utilizado pelo SonarQube para importar as informações de cobertura.

As evidências das execuções estão disponíveis em:

- [Testes unitários](./docs/evidencias/testes-unitarios.png)
- [Testes de integração](./docs/evidencias/testes-integracao.png)
- [Cobertura](./docs/evidencias/cobertura.png)

### Experiência com os testes

A implementação dos testes ajudou a compreender melhor a importância da separação de responsabilidades no backend.

Nos testes unitários, o uso de Mock Objects tornou possível testar os services sem depender do banco de dados real.

Já nos testes de integração, foi possível verificar a comunicação entre Express, rotas, controllers e services através de requisições HTTP simuladas com Supertest.

Essa separação tornou mais claro o papel de cada tipo de teste e também aumentou a segurança durante alterações e refatorações do código.

## Integração e Entrega Contínuas

O projeto utiliza **GitHub Actions** para executar automaticamente verificações sempre que mudanças são enviadas ao repositório. O workflow está em [`.github/workflows/backend-ci.yaml`](./.github/workflows/backend-ci.yaml) e é acionado por `push` e `pull_request` para `main`.

O pipeline completo possui 4 jobs em [`.github/workflows/backend-ci.yaml`](./.github/workflows/backend-ci.yaml):

1. **`test-and-sonar` (Shift-Left):** cache de lockfiles, checagem estática (`node --check`), ESLint + build do frontend, geração do Prisma Client, testes unitários, testes de integração em PostgreSQL 16 real, cobertura LCOV e análise **SonarQube com Quality Gate bloqueante** (`-Dsonar.qualitygate.wait=true`).
2. **`e2e-headless` (Shift-Left):** sobe PostgreSQL 16, aplica migrations e `seed`, compila o frontend, inicia o servidor, aguarda `GET /health` e executa os 5 cenários **Selenium + Firefox Headless**.
3. **`deploy` (CD):** apenas em `push` na `main` ou tags `v*.*.*` com o CI verde, dispara o Deploy Hook da Render com o commit SHA testado.
4. **`smoke` (Shift-Right):** valida pós-deploy `GET /health` (`status: "ok"` e `database: "up"`), `GET /` (HTML do React) e `GET /api/quadras` na aplicação publicada.

O `Dockerfile` multi-stage gera um único container com o backend Express servindo o build do React. `render.yaml` define o Web Service Docker com health check em `/health` e auto deploy desativado.

A aplicação está publicada em <https://arena-ufrn-dbsz.onrender.com>. O deploy e o smoke test em produção foram executados com sucesso após os merges dos PRs [#24](https://github.com/pauloandrehxh/arena-ufrn/pull/24), [#26](https://github.com/pauloandrehxh/arena-ufrn/pull/26) e [#28](https://github.com/pauloandrehxh/arena-ufrn/pull/28). A raiz entrega o build do React, `/api` responde e `/health` retorna HTTP 200 — verificado por `curl` em produção. O serving estático agora detecta automaticamente o `index.html`, sem depender da variável `SERVE_STATIC`. Evidências completas em [`docs/evidencias/t4-cicd.md`](./docs/evidencias/t4-cicd.md).


## Referências de estudo

### CRUD e testes com Node.js

- [Build a CRUD API with TypeScript, Express, MongoDB, Zod and Jest](https://www.youtube.com/watch?v=vDLE8hqzA8I)

O tutorial apresenta a construção de uma API CRUD utilizando Express e demonstra a implementação de testes automatizados com Jest e Supertest, abordando operações de criação, consulta, atualização e exclusão.

### Documentações utilizadas

- [Jest](https://jestjs.io/)
- [Supertest](https://github.com/ladjs/supertest)
- [Prisma - Testing](https://www.prisma.io/docs/orm/prisma-client/testing)

## Roadmap e Evoluções Futuras

Todas as 12 User Stories planejadas (`US01`–`US12`) — reservas, disponibilidade, cancelamento lógico, reagendamento, limite semanal (2 horários/semana), autenticação JWT/cookie `HttpOnly`, RBAC (`ALUNO`/`GESTOR`), gestão de quadras/manutenção, gestão de usuários, frontend completo e CI/CD — já foram implementadas.

Como próximos passos de evolução contínua estão mapeados:

- **Desempenho (RNF05):** testes de carga com `k6` para medição formal de `p95 < 2s` sob concorrência elevada;
- **Compatibilidade multi-navegador (RNF04):** expansão da suíte E2E para Chrome e Edge além do Firefox Headless;
- **Testes de componentes React:** adição de testes unitários de interface com React Testing Library;
- **Integração institucional:** autenticação federada (SSO/SIGAA) e notificações por e-mail.

## Equipe

Projeto desenvolvido em dupla para fins acadêmicos.

| Integrante  | Responsabilidade | GitHub                                                       |
| ----------- | ---------------- | ------------------------------------------------------------ |
| Paulo André | Desenvolvimento  | [@pauloandrehxh](https://github.com/pauloandrehxh)           |
| Luis Felipe | Desenvolvimento  | [@Luisfelipelinhares](https://github.com/Luisfelipelinhares) |
