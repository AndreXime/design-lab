import type { Decorator } from '@storybook/react-vite'
import type { TechniqueMeta } from '../techniques/types'
import { TechniqueDocsPage } from './TechniqueDocsPage'
import { TechniqueStoryLayout } from './TechniqueStoryLayout'

export const techniqueShellDecorator: Decorator = (Story) => (
  <TechniqueStoryLayout>
    <Story />
  </TechniqueStoryLayout>
)

export function techniqueStoryParameters(demoSource: string) {
  return {
    layout: 'fullscreen' as const,
    docs: {
      source: {
        code: demoSource,
        language: 'tsx',
      },
    },
  }
}

export function techniqueDocsParameters(techniqueMeta: TechniqueMeta, demoSource: string) {
  return {
    ...techniqueStoryParameters(demoSource),
    docs: {
      ...techniqueStoryParameters(demoSource).docs,
      page: () => <TechniqueDocsPage meta={techniqueMeta} />,
    },
  }
}
