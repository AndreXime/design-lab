import { linkTo } from '@storybook/addon-links'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { techniques } from './data/techniques'

function HomeIndex() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">Storybook</p>
      <h1 className="mt-4 font-display text-4xl tracking-tight text-ink sm:text-5xl">Design Lab</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted leading-relaxed">
        Índice das técnicas de landing page. Abra uma demo isolada, veja o layout e copie o código
        na aba Docs.
      </p>

      <ul className="mt-14 space-y-0">
        {techniques.map((technique, index) => (
          <li key={technique.meta.slug} className="border-t border-line py-6">
            <p className="text-xs text-muted">{String(index + 1).padStart(2, '0')}</p>
            <button
              type="button"
              onClick={linkTo(`Techniques/${technique.meta.title}`, 'Default')}
              className="mt-2 block text-left font-display text-2xl text-ink hover:text-accent"
            >
              {technique.meta.title}
            </button>
            <p className="mt-3 text-sm text-muted leading-relaxed">{technique.meta.why}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}

const meta = {
  title: 'Home',
  component: HomeIndex,
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof HomeIndex>

export default meta
type Story = StoryObj<typeof meta>

export const Index: Story = {}
