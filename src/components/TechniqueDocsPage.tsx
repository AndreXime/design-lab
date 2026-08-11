import { Primary, Source } from '@storybook/addon-docs/blocks'
import type { TechniqueMeta } from '../techniques/types'
import { TechniqueHeader } from './TechniqueHeader'

interface TechniqueDocsPageProps {
  meta: TechniqueMeta
}

export function TechniqueDocsPage({ meta }: TechniqueDocsPageProps) {
  return (
    <>
      <TechniqueHeader meta={meta} />
      <Primary />
      <Source />
    </>
  )
}
