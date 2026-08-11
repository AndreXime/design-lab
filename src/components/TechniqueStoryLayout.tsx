import type { ReactNode } from 'react'
import type { TechniqueMeta } from '../techniques/types'
import { TechniqueHeader } from './TechniqueHeader'

interface TechniqueStoryLayoutProps {
  meta: TechniqueMeta
  children: ReactNode
}

export function TechniqueStoryLayout({ meta, children }: TechniqueStoryLayoutProps) {
  return (
    <div className="min-h-full bg-paper text-ink">
      <TechniqueHeader meta={meta} />
      <div className="mx-auto max-w-5xl px-6">
        <div className="border-t border-line" />
      </div>
      <div className="pt-2">{children}</div>
    </div>
  )
}
