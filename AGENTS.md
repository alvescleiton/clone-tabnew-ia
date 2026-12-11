# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br), desenvolvido para o curso [curso.dev](https://curso.dev) com o auxílio de agentes de IA.

Repositório: https://github.com/alvescleiton/clone-tabnew-ia

## Stack

- Next.js (App Router, pasta `app/`)
- React
- JavaScript (sem TypeScript)

As versões exatas estão no `package.json`.

## Comandos

- `npm run dev`: sobe o Postgres e inicia o servidor de desenvolvimento
- `npm run build`: gera o build de produção
- `npm start`: roda o build de produção
- `npm run services:up`: sobe o Postgres local no Docker (`infra/compose.yaml`, credenciais em `.env.development`)
- `npm run services:stop`: para o container do Postgres
- `npm run services:down`: remove o container do Postgres
- `npm run services:wait`: aguarda o Postgres aceitar conexões
- `npm run lint`: roda o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica se os arquivos estão formatados
- `npm test`: sobe o Postgres e o servidor Next.js e roda os testes com o Vitest
- `npm run test:watch`: roda o Vitest em modo watch (o servidor e o Postgres precisam estar rodando)

## Testes

- Toda rota precisa de um teste E2E que acessa o servidor e o banco de verdade, sem mocks.
- Os testes fazem requisições HTTP para `http://localhost:3000` e ficam em `tests/integration/`, espelhando o caminho da rota (ex.: `app/api/v1/status/route.js` → `tests/integration/api/v1/status/get.test.js`, um arquivo por método HTTP).
- Use `orchestrator.waitForAllServices()` (`tests/orchestrator.js`) no `beforeAll` para esperar o servidor ficar pronto.
