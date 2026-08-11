import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  techniqueShellDecorator,
  techniqueStoryParameters,
} from '../../../components/techniqueStory'
import { Demo, defaultArgs } from './Demo'
import demoSource from './Demo.tsx?raw'

const meta = {
  title: 'Techniques/Bleeding | Full-Bleed Sections',
  component: Demo,
  tags: ['!autodocs'],
  args: defaultArgs,
  decorators: [techniqueShellDecorator],
  parameters: techniqueStoryParameters(demoSource),
} satisfies Meta<typeof Demo>

export default meta
type Story = StoryObj<typeof meta>

export const FaixaEditorial: Story = {
  name: 'Faixa editorial',
}
