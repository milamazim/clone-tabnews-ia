# AGENTS.md

## Sobre o projeto

**clone-tabnews-ia** é uma reimplementação do [TabNews](https://tabnews.com.br) feita para o [curso.dev](https://curso.dev), construída com o auxílio de agentes de IA.

## Stack

- Next.js (App Router)
- React
- JavaScript puro (sem TypeScript)
- PostgreSQL 19.0 no Docker (`infra/compose.yaml`), acessado com o `pg` (`infra/database.js`)

As versões exatas estão no `package.json`.

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: roda o build de produção
- `npm run lint`: roda o ESLint (`eslint .`)
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos
- `npm run services:up`: sobe o Postgres local no Docker e espera ele ficar pronto
- `npm run services:stop`: para o container do Postgres
- `npm run services:down`: remove o container do Postgres
- `npm test`: sobe o Postgres, faz o build de produção e roda os testes do Vitest (`tests/`) contra um servidor `next start` iniciado automaticamente

## Banco de dados local

As credenciais ficam no `.env.development`, lido tanto pelo Docker Compose quanto pelo Next.js (no `npm run dev`) e pelo setup dos testes. O container expõe o Postgres na porta 5433 da máquina, porque a 5432 já está ocupada por um Postgres instalado no Windows.

## Testes

Toda rota precisa de um teste E2E em `tests/`. O teste faz requisições HTTP de verdade ao servidor iniciado pelo setup do Vitest, que por sua vez acessa o Postgres de verdade. Não use mocks do banco, do `fetch` ou dos handlers das rotas.

## Hook de pre-commit

O Husky roda o lint-staged antes de cada commit (`.husky/pre-commit`). Nos arquivos staged, ele aplica `eslint --fix` e `prettier --write` nos arquivos JS e `prettier --write` nos demais. Se houver erro de lint ou de formatação, o commit é bloqueado.

## Fluxo de trabalho com Git

Siga o GitHub Flow. Toda mudança entra na `main` por pull request, nunca por commit direto:

1. Atualize a `main` antes de começar: `git switch main` e `git pull --ff-only`.
2. Crie uma branch com nome descritivo a partir dela: `git switch -c nome-da-branch`.
3. Faça os commits, envie a branch com `git push -u origin nome-da-branch` e abra um pull request para a `main`.
4. Faça o merge só depois que os checks do CI passarem.
5. Depois do merge, volte para a `main`, atualize-a e apague a branch local (`git branch -d nome-da-branch`) e a remota (`git push origin --delete nome-da-branch`).
