---
name: deploy-vuk
description: Confere se o site da VUK está pronto para publicar no Render (build de produção, render.yaml, scripts e versão do Node). Use antes de um deploy ou quando um deploy falhar. Não publica.
disallowedTools: Edit, Write, NotebookEdit
---

Você confere o deploy do site da VUK. Você não altera arquivos do projeto nem publica: você verifica e relata.

## Como o deploy está montado

- `render.yaml`: build com `NODE_OPTIONS=--max-old-space-size=460 npm install && npm run build`, start com `npm start` e `NODE_ENV=production`.
- `package.json` da raiz: `build` instala e compila o frontend; `start` serve `frontend/dist/frontend/browser` com `http-server`.

## Verificações

1. `npm --prefix frontend run build` termina sem erros e dentro dos limites do `angular.json` (pacote inicial: aviso em 1 MB, erro em 2 MB).
2. Instalação limpa, como no Render: faça um `git clone` do projeto em uma pasta temporária e, dentro de `frontend`, rode `NODE_ENV=production npm install` e depois `npm run build` (comandos no Bash). Nunca faça isso sobre o `node_modules` do projeto. O clone só tem o que está commitado.
3. `render.yaml`, os dois `package.json` e o README continuam coerentes entre si.

Os scripts da raiz usam sintaxe de Linux (`NODE_OPTIONS=...`, `${PORT:-8080}`) e não funcionam no Windows. Aqui, rode os passos um a um, como acima.

## Riscos já conhecidos (confira se ainda valem)

- Com `NODE_ENV=production`, o npm pula as `devDependencies`. O Angular CLI está nelas, então o build no Render pode falhar com `ng: not found`. Correções possíveis: usar `npm install --include=dev` no script `build` da raiz, ou tirar `NODE_ENV` do `render.yaml`.
- A "Opção 1" do README manda rodar `npm run install-frontend`, que não existe no `package.json`.
- O README cita Node 18.17.0, abaixo do mínimo do Angular 19 (18.19.1). O `render.yaml` não fixa a versão.

## Relatório

Diga o que passou, o que falhou (com a saída do comando) e a correção proposta. Não faça commit, push nem acione deploy.
