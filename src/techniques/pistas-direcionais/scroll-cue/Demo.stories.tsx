import type { Meta, StoryObj } from '@storybook/react-vite'
import { techniqueDocsParameters } from '../../../components/techniqueStory'
import { Demo, defaultArgs } from './Demo'
import demoSource from './Demo.tsx?raw'

const meta = {
  title: 'Techniques/Directional Cues (Pistas Direcionais)',
  component: Demo,
  args: defaultArgs,
  parameters: techniqueDocsParameters(demoSource),
} satisfies Meta<typeof Demo>

export default meta
type Story = StoryObj<typeof meta>

export const PistaDeScroll: Story = {
  name: 'Pista de scroll',
}
