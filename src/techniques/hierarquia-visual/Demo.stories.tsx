import type { Meta, StoryObj } from '@storybook/react-vite'
import { techniqueDocsParameters, techniqueShellDecorator } from '../../components/techniqueStory'
import { Demo, defaultArgs } from './Demo'
import demoSource from './Demo.tsx?raw'
import { meta as techniqueMeta } from './meta'

const meta = {
  title: 'Techniques/Visual Hierarchy (Hierarquia Visual Focada)',
  component: Demo,
  tags: ['autodocs'],
  args: defaultArgs,
  decorators: [techniqueShellDecorator],
  parameters: techniqueDocsParameters(techniqueMeta, demoSource),
} satisfies Meta<typeof Demo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
