import { Stories } from '@storybook/addon-docs/blocks'
import type { TechniqueMeta } from '../techniques/types'

interface TechniqueDocsPageProps {
  meta: TechniqueMeta
}

export function TechniqueDocsPage({ meta }: TechniqueDocsPageProps) {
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
      <Stories includePrimary />
    </>
  )
}
