# Design Lab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Porto Vite/React com home e 13 rotas de técnicas de landing, cada uma com explicação + demo ao vivo em contexto fictício.

**Architecture:** Catálogo tipado em `src/data/techniques.ts` alimenta home, rotas e prev/next. Cada técnica vive em `src/techniques/<slug>/` com `meta` + `Demo`. Shell neutro; personalidade visual só dentro das demos.

**Tech Stack:** Vite, React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), React Router DOM, Vitest (helpers do catálogo).

## Global Constraints

- UI em português brasileiro
- Sem dark mode (shell e catálogo)
- Mobile-first; `flex-row` / multi-coluna só a partir de `lg`
- Textos `what` / `why` alinhados a `design.md` (exceto dark mode, fora do escopo)
- `prefers-reduced-motion`: sem parallax/scroll pesado
- Commits no estilo Conventional Commits, descrição em PT-BR
- Spec: `docs/superpowers/specs/2026-08-10-design-lab-landing-techniques-design.md`

---

## File Structure

```
src/
  main.tsx
  index.css
  app/
    App.tsx                 # BrowserRouter + Routes
    ShellLayout.tsx         # header + Outlet
  pages/
    HomePage.tsx
    TechniquePage.tsx
    NotFoundPage.tsx
  components/
    BackLink.tsx
    TechniqueHeader.tsx
    TechniquePager.tsx
  data/
    techniques.ts           # registry + helpers
  techniques/
    types.ts
    full-bleed/
      meta.ts
      Demo.tsx
      index.ts
    hierarquia-visual/
    color-blocking/
    whitespace/
    bento-grid/
    padrao-f-z/
    sticky-nav/
    micro-interacoes/
    scroll-parallax/
    pistas-direcionais/
    glass-neuro/
    skeleton-loaders/
    gated-content/
  hooks/
    usePrefersReducedMotion.ts
  test/
    setup.ts
```

Arquivos de referência (não modificar na implementação, só ler): `design.md`, `sections.md`.

---

### Task 1: Scaffold Vite + Tailwind + Router

**Files:**
- Create: projeto Vite na raiz `/home/andre/Projetos/design` (template `react-ts`)
- Modify: `vite.config.ts`, `src/index.css`, `src/main.tsx`, `package.json`
- Delete: boilerplate `src/App.css`, assets de logo se sobrarem

**Interfaces:**
- Consumes: nada
- Produces: app Vite rodando com Tailwind e React Router instalados

- [ ] **Step 1: Scaffold na raiz (preservar docs e md)**

```bash
cd /home/andre/Projetos/design
npm create vite@latest . -- --template react-ts
```

Se o CLI reclamar de diretório não vazio, criar em pasta temp e mover `package.json`, `src`, `index.html`, configs para a raiz sem apagar `docs/`, `design.md`, `sections.md`.

- [ ] **Step 2: Instalar dependências**

```bash
npm install
npm install react-router-dom
npm install -D tailwindcss @tailwindcss/vite vitest @testing-library/react @testing-library/jest-dom jsdom
```

- [ ] **Step 3: Configurar Vite + Tailwind + Vitest**

`vite.config.ts`:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
```

`src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;700&family=Sora:wght@400;500;600&display=swap');
@import 'tailwindcss';

@theme {
  --font-display: 'Fraunces', Georgia, serif;
  --font-sans: 'Sora', ui-sans-serif, system-ui, sans-serif;
  --color-ink: #14120b;
  --color-muted: #5c574c;
  --color-paper: #f7f4ec;
  --color-line: #ddd6c5;
  --color-accent: #0f6b5c;
}

html,
body,
#root {
  min-height: 100%;
}

body {
  margin: 0;
  font-family: var(--font-sans);
  color: var(--color-ink);
  background: var(--color-paper);
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

`src/test/setup.ts`:

```ts
import '@testing-library/jest-dom/vitest'
```

Em `package.json`, scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  }
}
```

- [ ] **Step 4: Placeholder mínimo e verificar build**

`src/main.tsx` monta `<App />`. `src/app/App.tsx` temporário:

```tsx
export default function App() {
  return <h1 className="font-sans text-3xl text-ink p-8">Design Lab</h1>
}
```

Run: `npm run build`  
Expected: exit 0

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "$(cat <<'EOF'
chore: scaffold Vite React TS Tailwind e Router

EOF
)"
```

---

### Task 2: Tipos, catálogo vazio e helpers

**Files:**
- Create: `src/techniques/types.ts`, `src/data/techniques.ts`, `src/data/techniques.test.ts`, `src/hooks/usePrefersReducedMotion.ts`

**Interfaces:**
- Consumes: nada
- Produces:
  - `TechniqueSlug` union dos 13 slugs
  - `TechniqueMeta { slug, title, what, why }`
  - `TechniqueModule { meta: TechniqueMeta; Demo: ComponentType }`
  - `techniques: TechniqueModule[]`
  - `getTechniqueBySlug(slug: string): TechniqueModule | undefined`
  - `getAdjacentTechniques(slug: string): { prev?: TechniqueModule; next?: TechniqueModule }`
  - `usePrefersReducedMotion(): boolean`

- [ ] **Step 1: Escrever teste que falha**

`src/data/techniques.test.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { getAdjacentTechniques, getTechniqueBySlug, techniques } from './techniques'

describe('techniques catalog', () => {
  it('tem exatamente 13 técnicas e slugs únicos', () => {
    expect(techniques).toHaveLength(13)
    const slugs = techniques.map((t) => t.meta.slug)
    expect(new Set(slugs).size).toBe(13)
  })

  it('resolve por slug e devolve undefined para inválido', () => {
    expect(getTechniqueBySlug('full-bleed')?.meta.title).toBeTruthy()
    expect(getTechniqueBySlug('dark-mode')).toBeUndefined()
    expect(getTechniqueBySlug('nao-existe')).toBeUndefined()
  })

  it('calcula prev/next na ordem do catálogo', () => {
    const first = techniques[0].meta.slug
    const last = techniques[techniques.length - 1].meta.slug
    expect(getAdjacentTechniques(first).prev).toBeUndefined()
    expect(getAdjacentTechniques(first).next?.meta.slug).toBe(techniques[1].meta.slug)
    expect(getAdjacentTechniques(last).next).toBeUndefined()
    expect(getAdjacentTechniques(last).prev?.meta.slug).toBe(
      techniques[techniques.length - 2].meta.slug,
    )
  })
})
```

- [ ] **Step 2: Rodar teste (deve falhar)**

Run: `npm test`  
Expected: FAIL (módulo ou length)

- [ ] **Step 3: Implementar tipos e stubs**

`src/techniques/types.ts`:

```ts
import type { ComponentType } from 'react'

export type TechniqueSlug =
  | 'full-bleed'
  | 'hierarquia-visual'
  | 'color-blocking'
  | 'whitespace'
  | 'bento-grid'
  | 'padrao-f-z'
  | 'sticky-nav'
  | 'micro-interacoes'
  | 'scroll-parallax'
  | 'pistas-direcionais'
  | 'glass-neuro'
  | 'skeleton-loaders'
  | 'gated-content'

export interface TechniqueMeta {
  slug: TechniqueSlug
  title: string
  what: string
  why: string
}

export interface TechniqueModule {
  meta: TechniqueMeta
  Demo: ComponentType
}
```

Criar 13 pastas `src/techniques/<slug>/` com:

`meta.ts` (textos de `design.md`), `Demo.tsx` placeholder (`return <div data-demo={slug}>Demo</div>`), `index.ts` exportando `{ meta, Demo }`.

`src/data/techniques.ts`:

```ts
import type { TechniqueModule } from '../techniques/types'
import { fullBleed } from '../techniques/full-bleed'
// ... importar as 13 na ordem do spec

export const techniques: TechniqueModule[] = [
  fullBleed,
  // ... demais na ordem dos slugs do spec
]

export function getTechniqueBySlug(slug: string): TechniqueModule | undefined {
  return techniques.find((t) => t.meta.slug === slug)
}

export function getAdjacentTechniques(slug: string): {
  prev?: TechniqueModule
  next?: TechniqueModule
} {
  const index = techniques.findIndex((t) => t.meta.slug === slug)
  if (index === -1) return {}
  return {
    prev: index > 0 ? techniques[index - 1] : undefined,
    next: index < techniques.length - 1 ? techniques[index + 1] : undefined,
  }
}
```

Ordem obrigatória dos slugs:  
`full-bleed`, `hierarquia-visual`, `color-blocking`, `whitespace`, `bento-grid`, `padrao-f-z`, `sticky-nav`, `micro-interacoes`, `scroll-parallax`, `pistas-direcionais`, `glass-neuro`, `skeleton-loaders`, `gated-content`.

`usePrefersReducedMotion.ts`:

```ts
import { useEffect, useState } from 'react'

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return reduced
}
```

- [ ] **Step 4: Rodar testes**

Run: `npm test`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/techniques src/data src/hooks
git commit -m "$(cat <<'EOF'
feat: adiciona catálogo tipado das 13 técnicas

EOF
)"
```

---

### Task 3: Shell, Home, TechniquePage e 404

**Files:**
- Create: `src/app/ShellLayout.tsx`, `src/pages/HomePage.tsx`, `src/pages/TechniquePage.tsx`, `src/pages/NotFoundPage.tsx`, `src/components/BackLink.tsx`, `src/components/TechniqueHeader.tsx`, `src/components/TechniquePager.tsx`
- Modify: `src/app/App.tsx`, `src/main.tsx`

**Interfaces:**
- Consumes: `techniques`, `getTechniqueBySlug`, `getAdjacentTechniques`
- Produces: rotas `/`, `/tecnicas/:slug`, `*`

- [ ] **Step 1: Componentes de shell**

`BackLink.tsx`: `Link` para `/` com texto "Voltar".

`TechniqueHeader.tsx`: recebe `TechniqueMeta`, renderiza `title`, seções "O que é" / "Por que usar".

`TechniquePager.tsx`: recebe `prev`/`next` opcionais, links para `/tecnicas/:slug`.

`ShellLayout.tsx`: header com "Design Lab" + Home; `<Outlet />`.

- [ ] **Step 2: Páginas**

`HomePage.tsx`: título, frase de propósito, lista das técnicas (nome + `why` truncado/curto + `Link`).

`TechniquePage.tsx`: `useParams().slug` → `getTechniqueBySlug`; se undefined, `<Navigate to="/404" replace />` ou render `NotFoundPage`; senão `BackLink` + `TechniqueHeader` + `<technique.Demo />` + `TechniquePager`.

`NotFoundPage.tsx`: mensagem + link home.

- [ ] **Step 3: Router**

`App.tsx`:

```tsx
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ShellLayout } from './ShellLayout'
import { HomePage } from '../pages/HomePage'
import { TechniquePage } from '../pages/TechniquePage'
import { NotFoundPage } from '../pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<ShellLayout />}>
          <Route index element={<HomePage />} />
          <Route path="tecnicas/:slug" element={<TechniquePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
```

- [ ] **Step 4: Verificar manualmente**

Run: `npm run dev`  
Expected: home lista 13 itens; `/tecnicas/full-bleed` mostra meta + placeholder; `/tecnicas/x` é 404; `npm run build` exit 0

- [ ] **Step 5: Commit**

```bash
git add src/app src/pages src/components src/main.tsx
git commit -m "$(cat <<'EOF'
feat: adiciona shell, home, página de técnica e 404

EOF
)"
```

---

### Task 4: Demo Full-Bleed (hotel boutique)

**Files:**
- Modify: `src/techniques/full-bleed/Demo.tsx`, `src/techniques/full-bleed/meta.ts`

**Interfaces:**
- Consumes: `TechniqueModule` pattern
- Produces: hero 100vw com imagem edge-to-edge (sem inset card)

- [ ] **Step 1: Implementar Demo**

Hero full-bleed: `w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]` ou wrapper que escapa do container. Imagem Unsplash de hotel + marca inventada (ex.: "Casa Meridiana"), headline, CTA. Sem overlay de badges flutuantes. Conteúdo abaixo em largura limitada para contrastar com o bleed.

- [ ] **Step 2: Verificar**

Run: abrir `/tecnicas/full-bleed`  
Expected: mídia toca as bordas da viewport; explicação acima intacta

- [ ] **Step 3: Commit**

```bash
git commit -am "$(cat <<'EOF'
feat: demo full-bleed de hotel boutique

EOF
)"
```

---

### Task 5: Demo Hierarquia Visual (finanças)

**Files:**
- Modify: `src/techniques/hierarquia-visual/Demo.tsx`, `meta.ts`

- [ ] **Step 1: Implementar Demo**

Landing de app financeiro fictício (ex.: "Norta"). Escala tipográfica clara: display grande → subtítulo muted → CTA único. Poucos elementos; ordem de leitura óbvia sem decoração competindo.

- [ ] **Step 2: Verificar em `/tecnicas/hierarquia-visual`**

- [ ] **Step 3: Commit** `feat: demo de hierarquia visual para app financeiro`

---

### Task 6: Demo Color Blocking (wellness)

**Files:**
- Modify: `src/techniques/color-blocking/Demo.tsx`, `meta.ts`

- [ ] **Step 1: Implementar Demo**

Três seções empilhadas com fundos contrastantes (ex.: sage escuro → off-white → terracota suave **não** cream+#terracotta genérico de IA; usar paleta própria: `#1a3a32`, `#f3faf7`, `#c45c26`). Sem divisores de linha; só troca de bloco.

- [ ] **Step 2: Verificar** `/tecnicas/color-blocking`

- [ ] **Step 3: Commit** `feat: demo de color blocking para clínica wellness`

---

### Task 7: Demo Whitespace (perfume premium)

**Files:**
- Modify: `src/techniques/whitespace/Demo.tsx`, `meta.ts`

- [ ] **Step 1: Implementar Demo**

Marca inventada (ex.: "Lumen"). Pouquíssimo texto, padding generoso (`py-24`+), uma imagem ou silhueta, um CTA. Demonstrar ar negativo como produto.

- [ ] **Step 2: Verificar** `/tecnicas/whitespace`

- [ ] **Step 3: Commit** `feat: demo de whitespace para marca premium`

---

### Task 8: Demo Bento Grid (SaaS)

**Files:**
- Modify: `src/techniques/bento-grid/Demo.tsx`, `meta.ts`

- [ ] **Step 1: Implementar Demo**

Grid CSS irregular (`lg:grid-cols-4`, itens com `row-span`/`col-span` variados), cartões arredondados com features de SaaS fictício (ex.: "Orbit"). No mobile: coluna única.

- [ ] **Step 2: Verificar** `/tecnicas/bento-grid`

- [ ] **Step 3: Commit** `feat: demo de bento grid para SaaS`

---

### Task 9: Demo F/Z Pattern (curso online)

**Files:**
- Modify: `src/techniques/padrao-f-z/Demo.tsx`, `meta.ts`

- [ ] **Step 1: Implementar Demo**

Hero em Z no `lg+`: logo/brand top-left → headline → CTA top-right path → mídia bottom. Abaixo, bloco denso em F (títulos à esquerda, texto corrido). Mobile: stack que mantém ordem de prioridade.

- [ ] **Step 2: Verificar** `/tecnicas/padrao-f-z`

- [ ] **Step 3: Commit** `feat: demo de padrões F e Z para curso online`

---

### Task 10: Demo Sticky Nav + CTA (e-commerce tênis)

**Files:**
- Modify: `src/techniques/sticky-nav/Demo.tsx`, `meta.ts`

- [ ] **Step 1: Implementar Demo**

Dentro da demo (não no shell): header `sticky top-0` com logo e CTA; página longa (produtos fake); no mobile, barra inferior fixa com "Comprar". `z-index` local para não vazar no shell.

- [ ] **Step 2: Verificar scroll** `/tecnicas/sticky-nav`

- [ ] **Step 3: Commit** `feat: demo de sticky nav e CTA flutuante`

---

### Task 11: Demo Micro-interações

**Files:**
- Modify: `src/techniques/micro-interacoes/Demo.tsx`, `meta.ts`

- [ ] **Step 1: Implementar Demo**

Cards/botões com hover scale/sombra, focus ring visível, estado pressed. CSS transitions curtas; respeitar reduced motion (sem scale se reduced).

- [ ] **Step 2: Verificar** hover/focus em `/tecnicas/micro-interacoes`

- [ ] **Step 3: Commit** `feat: demo de micro-interações e feedback visual`

---

### Task 12: Demo Scroll + Parallax (estúdio)

**Files:**
- Modify: `src/techniques/scroll-parallax/Demo.tsx`, `meta.ts`
- Uses: `usePrefersReducedMotion`

- [ ] **Step 1: Implementar Demo**

Seções com fade-in via Intersection Observer; camada de fundo com translateY leve no scroll. Se `usePrefersReducedMotion()`, conteúdo aparece estático sem parallax.

- [ ] **Step 2: Verificar** com e sem reduced motion

- [ ] **Step 3: Commit** `feat: demo de scroll animations e parallax`

---

### Task 13: Demo Pistas Direcionais (waitlist)

**Files:**
- Modify: `src/techniques/pistas-direcionais/Demo.tsx`, `meta.ts`

- [ ] **Step 1: Implementar Demo**

Linha/seta SVG do copy ao formulário de email; gradiente ou olhar visual guiando ao input. Form só UI (preventDefault).

- [ ] **Step 2: Verificar** `/tecnicas/pistas-direcionais`

- [ ] **Step 3: Commit** `feat: demo de pistas direcionais em waitlist`

---

### Task 14: Demo Glass + Neumorphism (fintech)

**Files:**
- Modify: `src/techniques/glass-neuro/Demo.tsx`, `meta.ts`

- [ ] **Step 1: Implementar Demo**

Fundo com gradiente/mesh; painel `backdrop-blur` + borda translúcida; botão soft com sombras claras/escuras (neumorphism). Sem glow roxo genérico.

- [ ] **Step 2: Verificar** `/tecnicas/glass-neuro`

- [ ] **Step 3: Commit** `feat: demo de glassmorphism e neumorphism`

---

### Task 15: Demo Skeleton Loaders

**Files:**
- Modify: `src/techniques/skeleton-loaders/Demo.tsx`, `meta.ts`

- [ ] **Step 1: Implementar Demo**

Ao montar, mostrar skeletons 1.2s (ou botão "Simular reload"); depois cards de feed. Placeholders com `animate-pulse` e tamanhos fixos para evitar CLS.

- [ ] **Step 2: Verificar** `/tecnicas/skeleton-loaders`

- [ ] **Step 3: Commit** `feat: demo de skeleton loaders`

---

### Task 16: Demo Gated Content

**Files:**
- Modify: `src/techniques/gated-content/Demo.tsx`, `meta.ts`

- [ ] **Step 1: Implementar Demo**

Preview parcial de tool; metade inferior com blur + overlay pedindo email; submit simula unlock (estado local) e revela o resto. Sem API.

- [ ] **Step 2: Verificar** `/tecnicas/gated-content`

- [ ] **Step 3: Commit** `feat: demo de gated content interativo`

---

### Task 17: Polimento final e verificação

**Files:**
- Modify: qualquer inconsistência de copy/meta; `index.html` title "Design Lab"

- [ ] **Step 1: Alinhar metas ao design.md**

Conferir `what`/`why` das 13 entradas. Garantir ausência de `dark-mode`.

- [ ] **Step 2: Smoke checklist**

```bash
npm test
npm run build
npm run dev
```

Checklist manual:
- [ ] Home lista 13 técnicas
- [ ] Cada `/tecnicas/:slug` tem explicação + demo
- [ ] Prev/next navega a ordem do catálogo
- [ ] 404 funciona
- [ ] Layout mobile ok até `md`; colunas só em `lg+`
- [ ] Sem toggle de tema no shell

- [ ] **Step 3: Commit**

```bash
git commit -am "$(cat <<'EOF'
chore: polimento final do Design Lab

EOF
)"
```

---

## Self-Review (plan vs spec)

| Spec | Task |
|---|---|
| Home + rotas por técnica | 3 |
| 13 slugs (sem dark mode) | 2, 17 |
| Stack Vite/TS/Tailwind/Router | 1 |
| Stack explicação → demo | 3 |
| Contextos por demo | 4–16 |
| sections.md só referência | (nenhuma task de seções) |
| 404 | 3 |
| reduced-motion | 1 (CSS), 11–12 |
| Critério npm run dev + 13 rotas | 17 |

Placeholders: nenhum TBD. Tipos `TechniqueSlug` / helpers consistentes entre Tasks 2–3.
