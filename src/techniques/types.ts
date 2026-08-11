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
  | 'logo-marquee'
  | 'split-layout'
  | 'scroll-snap'
  | 'horizontal-scroll'
  | 'tipografia-fluida'
  | 'overlapping-depth'
  | 'broken-grid'
  | 'pricing-psychology'
  | 'faq-accordion'
  | 'comparison-matrix'
  | 'risk-reversal'
  | 'cinematic-hero'
  | 'staggered-reveal'
  | 'magnetic-cta'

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
