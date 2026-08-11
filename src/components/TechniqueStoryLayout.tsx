import type { ReactNode } from 'react'

interface TechniqueStoryLayoutProps {
  children: ReactNode
}

export function TechniqueStoryLayout({ children }: TechniqueStoryLayoutProps) {
  return <div className="min-h-full bg-paper text-ink">{children}</div>
}
