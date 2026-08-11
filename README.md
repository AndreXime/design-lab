# Design Lab

Catálogo interativo de técnicas de layout e composição para landing pages.

Cada técnica tem documentação (o que é / por que usar) e pelo menos duas demos com **composições diferentes**, não só troca de args. Tudo roda no Storybook: Canvas para a demo isolada, Docs para o contexto e o código.

## Começar

```bash
npm install
npm run dev
```

Abre em [http://localhost:6006](http://localhost:6006).

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Storybook em desenvolvimento (`:6006`) |
| `npm run build` | Build estático em `dist/` |
| `npm run preview` | Serve o build (`serve dist`) |
| `npm run lint` | Biome + Tailwind lint |
| `npm run lint:fix` | Corrige o que der automaticamente |

## Estrutura

```text
src/
  Home.mdx                 # índice
  data/techniques.ts       # catálogo importado da Home
  components/              # página de Docs compartilhada
  techniques/
    <slug>/
      docs.mdx             # Meta + texto + variantes na Docs
      <variacao-a>/
        Demo.tsx
        Demo.stories.tsx
      <variacao-b>/
        Demo.tsx
        Demo.stories.tsx
.storybook/                # main, preview, manager (marca Design Lab)
public/logo.svg
```

Convenções importantes:

- Stories da mesma técnica compartilham o mesmo `title` (ex.: `Techniques/...`) para aparecerem juntas na sidebar.
- `docs.mdx` anexa as variantes com `<Meta of={...} />` e passa `variants={[...]}` para o `TechniqueDocsPage`.
- Cada `Demo` exporta `DemoProps`, `defaultArgs` e `Demo`. A story usa `args: defaultArgs` e `techniqueDocsParameters(demoSource)`.
- Layouts horizontais / multi-coluna só a partir do breakpoint `lg` (mobile-first).

## Adicionar uma técnica

1. Crie `src/techniques/<slug>/` com `docs.mdx` e pelo menos duas pastas de variação (`Demo.tsx` + `Demo.stories.tsx`).
2. Exporte `docs` no MDX (`slug`, `title`, `what`, `why`) e registre as stories no `variants`.
3. Inclua o `slug` em `src/techniques/types.ts`.
4. Importe `{ docs as ... }` em `src/data/techniques.ts` e adicione ao array `techniques`.

Espelhe uma técnica existente (ex.: `full-bleed` ou `bento-grid`) para manter o padrão.

## Stack

- React 19 + TypeScript
- Storybook 10 (React Vite) + addon Docs / Links
- Tailwind CSS 4
- Biome
