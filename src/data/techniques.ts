import { docs as bentoGrid } from '../techniques/bento-grid/docs.mdx'
import { docs as brokenGrid } from '../techniques/broken-grid/docs.mdx'
import { docs as cinematicHero } from '../techniques/cinematic-hero/docs.mdx'
import { docs as colorBlocking } from '../techniques/color-blocking/docs.mdx'
import { docs as comparisonMatrix } from '../techniques/comparison-matrix/docs.mdx'
import { docs as faqAccordion } from '../techniques/faq-accordion/docs.mdx'
import { docs as fullBleed } from '../techniques/full-bleed/docs.mdx'
import { docs as gatedContent } from '../techniques/gated-content/docs.mdx'
import { docs as glassNeuro } from '../techniques/glass-neuro/docs.mdx'
import { docs as hierarquiaVisual } from '../techniques/hierarquia-visual/docs.mdx'
import { docs as horizontalScroll } from '../techniques/horizontal-scroll/docs.mdx'
import { docs as logoMarquee } from '../techniques/logo-marquee/docs.mdx'
import { docs as magneticCta } from '../techniques/magnetic-cta/docs.mdx'
import { docs as microInteracoes } from '../techniques/micro-interacoes/docs.mdx'
import { docs as overlappingDepth } from '../techniques/overlapping-depth/docs.mdx'
import { docs as padraoFZ } from '../techniques/padrao-f-z/docs.mdx'
import { docs as pistasDirecionais } from '../techniques/pistas-direcionais/docs.mdx'
import { docs as pricingPsychology } from '../techniques/pricing-psychology/docs.mdx'
import { docs as riskReversal } from '../techniques/risk-reversal/docs.mdx'
import { docs as scrollParallax } from '../techniques/scroll-parallax/docs.mdx'
import { docs as scrollSnap } from '../techniques/scroll-snap/docs.mdx'
import { docs as skeletonLoaders } from '../techniques/skeleton-loaders/docs.mdx'
import { docs as splitLayout } from '../techniques/split-layout/docs.mdx'
import { docs as staggeredReveal } from '../techniques/staggered-reveal/docs.mdx'
import { docs as stickyNav } from '../techniques/sticky-nav/docs.mdx'
import { docs as tipografiaFluida } from '../techniques/tipografia-fluida/docs.mdx'
import type { TechniqueMeta } from '../techniques/types'
import { docs as whitespace } from '../techniques/whitespace/docs.mdx'

export const techniques: TechniqueMeta[] = [
  fullBleed,
  hierarquiaVisual,
  colorBlocking,
  whitespace,
  bentoGrid,
  padraoFZ,
  stickyNav,
  microInteracoes,
  scrollParallax,
  pistasDirecionais,
  glassNeuro,
  skeletonLoaders,
  gatedContent,
  logoMarquee,
  splitLayout,
  scrollSnap,
  horizontalScroll,
  tipografiaFluida,
  overlappingDepth,
  brokenGrid,
  pricingPsychology,
  faqAccordion,
  comparisonMatrix,
  riskReversal,
  cinematicHero,
  staggeredReveal,
  magneticCta,
]

export function getTechniqueBySlug(slug: string): TechniqueMeta | undefined {
  return techniques.find((technique) => technique.slug === slug)
}

export function getAdjacentTechniques(slug: string): {
  prev?: TechniqueMeta
  next?: TechniqueMeta
} {
  const index = techniques.findIndex((technique) => technique.slug === slug)
  if (index === -1) return {}
  return {
    prev: index > 0 ? techniques[index - 1] : undefined,
    next: index < techniques.length - 1 ? techniques[index + 1] : undefined,
  }
}
