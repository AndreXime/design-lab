import type { TechniqueMeta } from '../techniques/types'

interface TechniqueHeaderProps {
  meta: TechniqueMeta
}

export function TechniqueHeader({ meta }: TechniqueHeaderProps) {
  return (
    <header className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">{meta.title}</h1>
      <div className="mt-8 space-y-6">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">O que é</h2>
          <p className="mt-2 text-muted leading-relaxed">{meta.what}</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Por que usar
          </h2>
          <p className="mt-2 text-muted leading-relaxed">{meta.why}</p>
        </div>
      </div>
    </header>
  )
}
