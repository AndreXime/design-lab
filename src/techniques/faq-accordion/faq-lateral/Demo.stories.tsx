import type { Meta, StoryObj } from '@storybook/react-vite'
import { techniqueDocsParameters } from '../../../components/techniqueStory'
import { Demo, defaultArgs } from './Demo'
import demoSource from './Demo.tsx?raw'

const meta = {
  title: 'Techniques/FAQ Accordion | Progressive Disclosure',
  component: Demo,
  args: defaultArgs,
  parameters: techniqueDocsParameters(demoSource),
} satisfies Meta<typeof Demo>

export default meta
type Story = StoryObj<typeof meta>

export const FaqComIndiceLateral: Story = {
  name: 'FAQ com índice lateral',
}
