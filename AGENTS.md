# AGENTS.md

## Sobre o projeto

**clone-tabnews-ia** é uma reimplementação do [TabNews](https://tabnews.com.br) feita para o [curso.dev](https://curso.dev), construída com o auxílio de agentes de IA.

## Stack

- Next.js (App Router)
- React
- JavaScript puro (sem TypeScript)

As versões exatas estão no `package.json`.

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: roda o build de produção
- `npm run lint`: roda o ESLint (`eslint .`)
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos
- `npm test`: faz o build de produção e roda os testes do Vitest (`tests/`) contra um servidor `next start` iniciado automaticamente

## Hook de pre-commit

O Husky roda o lint-staged antes de cada commit (`.husky/pre-commit`). Nos arquivos staged, ele aplica `eslint --fix` e `prettier --write` nos arquivos JS e `prettier --write` nos demais. Se houver erro de lint ou de formatação, o commit é bloqueado.
