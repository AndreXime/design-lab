import { describe, expect, it } from 'vitest'
import { getAdjacentTechniques, getTechniqueBySlug, techniques } from './techniques'

describe('techniques catalog', () => {
  it('tem exatamente 27 técnicas e slugs únicos', () => {
    expect(techniques).toHaveLength(27)
    const slugs = techniques.map((t) => t.meta.slug)
    expect(new Set(slugs).size).toBe(27)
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
