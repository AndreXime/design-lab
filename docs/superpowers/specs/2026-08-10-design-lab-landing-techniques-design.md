# Design Lab: porto de técnicas de landing page

**Data:** 2026-08-10  
**Status:** aprovado em conversa; aguardando review do arquivo

## Objetivo

Porto navegável para demonstrar técnicas de design usadas em landing pages. Cada técnica tem uma página com explicação curta e uma demo ao vivo em contexto fictício próprio, para o visitante ver o efeito na prática.

## Decisões fechadas

- Estrutura: home com índice + uma rota por técnica
- Contextos variados por técnica (não um produto único)
- `sections.md` é só referência interna; sem área/páginas de “tipos de seção”
- Layout da página: stack (explicação no topo → demo em tela cheia abaixo)
- Abordagem: lab de páginas isoladas (não design system pesado, não Storybook)
- Sem dark mode: sem toggle no shell e sem técnica “Dark Mode Toggle / Dynamic Theming” (13 demos)

## Stack

- Vite
- React + TypeScript
- Tailwind CSS
- React Router

## Arquitetura

### Rotas

| Rota | Conteúdo |
|---|---|
| `/` | Home: índice das 13 técnicas |
| `/tecnicas/:slug` | Página da técnica (explicação + demo) |
| `*` | 404 simples com link para home |

### Slugs

`full-bleed`, `hierarquia-visual`, `color-blocking`, `whitespace`, `bento-grid`, `padrao-f-z`, `sticky-nav`, `micro-interacoes`, `scroll-parallax`, `pistas-direcionais`, `glass-neuro`, `skeleton-loaders`, `gated-content`

### Estrutura de pastas

```
src/
  app/           # router, layout shell
  pages/         # Home, TechniquePage, NotFound
  techniques/    # um módulo por técnica (meta + Demo)
  components/    # shell: TechniqueHeader, BackLink, TechniqueNav
  data/          # catálogo tipado (fonte única)
```

Cada técnica exporta metadados (título, o que é, por quê) e o componente `Demo`. `TechniquePage` monta header + demo a partir do catálogo.

### Modelo de dados

Fonte única em `src/data/techniques.ts`: array tipado com `slug`, `title`, `what`, `why`, e o componente de demo. Home, prev/next e resolução de rota leem dessa lista.

Textos de `what` / `why` vêm de `design.md` (exceto a entrada de dark mode, que fica fora do porto).

## UX

### Shell

- Barra fina: nome do porto (ex.: “Design Lab”) + link Home
- Visual neutro e estável; personalidade visual vive dentro de cada demo
- Sem toggle de tema; shell sempre claro
- Mobile-first; navegação/layout em colunas só a partir de `lg`

### Home

- Título + frase de propósito
- Lista/grid das 13 técnicas: nome, resumo do “por quê”, link
- Sem cards pesados; tipografia e whitespace guiam a leitura

### Página da técnica

1. Link “Voltar”
2. Bloco curto: título, O que é, Por que usar
3. Separador leve
4. Demo em largura total, contexto fictício próprio
5. Rodapé mínimo: técnica anterior / próxima (ordem do catálogo)

Demos que dependem de leitura “desktop” (ex.: F/Z) têm adaptação mobile que preserva a lição, sem forçar layout quebrado.

## Mapa de demos

| Slug | Contexto |
|---|---|
| `full-bleed` | Hotel boutique: hero com mídia edge-to-edge |
| `hierarquia-visual` | App de finanças: título → subtítulo → CTA |
| `color-blocking` | Clínica/wellness: fundos claro/escuro/accent alternando |
| `whitespace` | Marca premium (perfume): muito ar, pouco texto |
| `bento-grid` | SaaS de produtividade: features em grid irregular |
| `padrao-f-z` | Curso online: hero em Z-pattern |
| `sticky-nav` | E-commerce de tênis: header sticky + CTA flutuante no mobile |
| `micro-interacoes` | Marketing/dashboard: hover, estados de botão e cards |
| `scroll-parallax` | Estúdio criativo: fade-ins e camadas no scroll |
| `pistas-direcionais` | Waitlist: setas/linhas guiando ao formulário |
| `glass-neuro` | Fintech: painéis glass e elementos soft/neumorphic |
| `skeleton-loaders` | Feed de conteúdo: skeletons → conteúdo simulado |
| `gated-content` | Tool de design: preview parcial + blur pedindo email |

Seções de `sections.md` (Hero, Pricing, FAQ, etc.) aparecem só quando sustentam a técnica em foco.

## Detalhes técnicos

- Animações: CSS + Intersection Observer; parallax leve, sem lib pesada obrigatória
- Imagens: placeholders remotos (ex.: Unsplash) e/ou CSS/SVG
- `prefers-reduced-motion`: desliga parallax e animações de scroll pesadas; micro-interações mínimas ou estáticas
- Gated content: só UI simulada (sem backend)
- Idioma da UI: português brasileiro

## Fora de escopo (v1)

- Dark mode (shell e técnica)
- CMS, i18n, autenticação, API real
- Páginas dedicadas às seções do `sections.md`
- Storybook / design system completo
- Testes E2E automatizados (smoke manual)

## Critério de pronto

- `npm run dev` sobe o app
- Home lista as 13 técnicas
- Cada rota `/tecnicas/:slug` mostra explicação + demo utilizável em mobile e desktop
- Slug inválido cai em 404 com caminho de volta à home
