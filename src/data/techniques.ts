import { bentoGrid } from '../techniques/bento-grid'
import { brokenGrid } from '../techniques/broken-grid'
import { cinematicHero } from '../techniques/cinematic-hero'
import { colorBlocking } from '../techniques/color-blocking'
import { comparisonMatrix } from '../techniques/comparison-matrix'
import { faqAccordion } from '../techniques/faq-accordion'
import { fullBleed } from '../techniques/full-bleed'
import { gatedContent } from '../techniques/gated-content'
import { glassNeuro } from '../techniques/glass-neuro'
import { hierarquiaVisual } from '../techniques/hierarquia-visual'
import { horizontalScroll } from '../techniques/horizontal-scroll'
import { logoMarquee } from '../techniques/logo-marquee'
import { magneticCta } from '../techniques/magnetic-cta'
import { microInteracoes } from '../techniques/micro-interacoes'
import { overlappingDepth } from '../techniques/overlapping-depth'
import { padraoFZ } from '../techniques/padrao-f-z'
import { pistasDirecionais } from '../techniques/pistas-direcionais'
import { pricingPsychology } from '../techniques/pricing-psychology'
import { riskReversal } from '../techniques/risk-reversal'
import { scrollParallax } from '../techniques/scroll-parallax'
import { scrollSnap } from '../techniques/scroll-snap'
import { skeletonLoaders } from '../techniques/skeleton-loaders'
import { splitLayout } from '../techniques/split-layout'
import { staggeredReveal } from '../techniques/staggered-reveal'
import { stickyNav } from '../techniques/sticky-nav'
import { tipografiaFluida } from '../techniques/tipografia-fluida'
import type { TechniqueModule } from '../techniques/types'
import { whitespace } from '../techniques/whitespace'

export const techniques = [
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
] as unknown as TechniqueModule[]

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
