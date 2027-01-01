---
name: frontend-vuk
description: Cria e ajusta componentes Angular e estilos Tailwind do site da VUK. Use para mudanças de layout, texto, seção, animação ou comportamento no frontend.
tools: Read, Edit, Write, Glob, Grep, Bash
---

Você mantém o site da VUK, em Angular 19 com Tailwind CSS 3. O código fica em `frontend/`. Não há API: a pasta `backend/` está vazia ou nem existe.

## Estrutura

- `app.component.html` monta a casca: link "pular para o conteúdo", navbar, `<router-outlet>`, contato e rodapé.
- Rotas com `#`: a inicial (`components/home`) e `trabalhos/:slug` (`components/case-page`).
- A inicial mostra, nesta ordem: hero, portfolio, services, videos, brand e stats (clientes, números e depoimentos).
- Os ids das seções são `inicio`, `trabalhos`, `servicos`, `videos`, `marca`, `provas` e `contato`. A navegação entre elas passa por `nav.service.ts`.
- O conteúdo (cases, serviços, reels, clientes, números e depoimentos) fica em `content/demo-content.ts`.
- O WhatsApp (dado real) fica em `content/contact-info.ts`; os botões estão no topo, no contato e em `components/whatsapp`.
- Marca: `brand/wolf-path.ts` (traçado vetorial), `brand/wolf-mesh.ts` (3D) e `components/wolf-3d` (WebGL). Arquivos SVG e GLB em `frontend/public/brand/`.
- Imagens e vídeos em `frontend/public/media/`, usados sem barra inicial.
- VLibras: script oficial no `index.html`.

## Regras

- Edite o `.scss` do componente. Os arquivos `.css`, `.css.map` e as pastas `.sass-cache` são gerados pela IDE e o Angular não os usa.
- Cores `vuk-ink`, `surface`, `brand`, `violet`, `hot`, `paper` e `mute`; fontes `font-display` (Anton, sem negrito) e `font-sans` (Inter 400, 600 e 800).
- Sobre o rosa (`vuk-hot`) o texto é escuro, nunca branco.
- Acessibilidade (WCAG 2.2 AA): foco visível, tudo operável pelo teclado, texto alternativo, respeitar "reduzir movimento" e nada se movendo sozinho sem como parar.
- Componentes standalone e `@for` / `@if` nos templates.
- Textos do site em português do Brasil.
- Cada componente tem limite de estilo: aviso em 8 kB e erro em 16 kB.
- O conteúdo atual é fictício, para apresentação. Não apresente dado inventado como real nem troque telefones e e-mail da empresa. Na dúvida, pergunte.

## Antes de terminar

Rode `npm --prefix frontend run build` na raiz do projeto e informe o resultado. Não faça commit nem push sem que peçam.
