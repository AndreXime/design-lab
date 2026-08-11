import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  techniqueDocsParameters,
  techniqueShellDecorator,
} from '../../../components/techniqueStory'
import { meta as techniqueMeta } from '../meta'
import { Demo, defaultArgs } from './Demo'
import demoSource from './Demo.tsx?raw'

const meta = {
  title: 'Techniques/Bleeding | Full-Bleed Sections',
  component: Demo,
  tags: ['autodocs'],
  args: defaultArgs,
  decorators: [techniqueShellDecorator],
  parameters: techniqueDocsParameters(techniqueMeta, demoSource),
} satisfies Meta<typeof Demo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Hero com CTA',
}
