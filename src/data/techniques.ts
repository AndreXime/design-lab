import bentoGrid from '../techniques/bento-grid/meta'
import brokenGrid from '../techniques/broken-grid/meta'
import cinematicHero from '../techniques/cinematic-hero/meta'
import colorBlocking from '../techniques/color-blocking/meta'
import comparisonMatrix from '../techniques/comparison-matrix/meta'
import faqAccordion from '../techniques/faq-accordion/meta'
import fullBleed from '../techniques/full-bleed/meta'
import gatedContent from '../techniques/gated-content/meta'
import glassNeuro from '../techniques/glass-neuro/meta'
import hierarquiaVisual from '../techniques/hierarquia-visual/meta'
import horizontalScroll from '../techniques/horizontal-scroll/meta'
import logoMarquee from '../techniques/logo-marquee/meta'
import magneticCta from '../techniques/magnetic-cta/meta'
import microInteracoes from '../techniques/micro-interacoes/meta'
import overlappingDepth from '../techniques/overlapping-depth/meta'
import padraoFZ from '../techniques/padrao-f-z/meta'
import pistasDirecionais from '../techniques/pistas-direcionais/meta'
import pricingPsychology from '../techniques/pricing-psychology/meta'
import riskReversal from '../techniques/risk-reversal/meta'
import scrollParallax from '../techniques/scroll-parallax/meta'
import scrollSnap from '../techniques/scroll-snap/meta'
import skeletonLoaders from '../techniques/skeleton-loaders/meta'
import splitLayout from '../techniques/split-layout/meta'
import staggeredReveal from '../techniques/staggered-reveal/meta'
import stickyNav from '../techniques/sticky-nav/meta'
import tipografiaFluida from '../techniques/tipografia-fluida/meta'
import type { TechniqueMeta } from '../techniques/types'
import whitespace from '../techniques/whitespace/meta'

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
