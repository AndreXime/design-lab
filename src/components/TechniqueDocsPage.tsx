import { Canvas } from '@storybook/addon-docs/blocks'
import type { ModuleExport, ModuleExports } from 'storybook/internal/types'
import type { TechniqueMeta } from '../techniques/types'

interface TechniqueDocsPageProps {
  meta: TechniqueMeta
  variants: ModuleExports[]
}

function namedStoryExports(moduleExports: ModuleExports): ModuleExport[] {
  return Object.entries(moduleExports)
    .filter(([key]) => key !== 'default' && !key.startsWith('__'))
    .map(([, value]) => value)
}

export function TechniqueDocsPage({ meta, variants }: TechniqueDocsPageProps) {
  return (
    <>
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">{meta.title}</h1>
        <div className="space-y-6">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              O que é
            </h2>
            <p className="text-muted leading-relaxed">{meta.what}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Por que usar
            </h2>
            <p className="text-muted leading-relaxed">{meta.why}</p>
          </div>
        </div>
      </header>
      {variants.flatMap((variant, variantIndex) =>
        namedStoryExports(variant).map((story, storyIndex) => (
          <Canvas
            key={`${variantIndex}-${storyIndex}`}
            of={story}
            meta={variant}
          />
        )),
      )}
    </>
  )
}
