import type { Meta, StoryObj } from '@storybook/react-vite'
import { TechniqueStoryLayout } from '../../components/TechniqueStoryLayout'
import { Demo } from './Demo'
import demoSource from './Demo.tsx?raw'
import { meta as techniqueMeta } from './meta'

const meta = {
  title: 'Techniques/Skeleton Loaders & Progressive Image Loading',
  component: Demo,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TechniqueStoryLayout meta={techniqueMeta}>
        <Story />
      </TechniqueStoryLayout>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: [
          '**O que é:** ' + techniqueMeta.what,
          '',
          '**Por que usar:** ' + techniqueMeta.why,
        ].join('\n'),
      },
      source: {
        code: demoSource,
        language: 'tsx',
      },
    },
  },
} satisfies Meta<typeof Demo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
