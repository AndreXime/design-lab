import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    controls: {
      disableSaveFromUI: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'padded',
    docs: {
      codePanel: true,
      source: {
        type: 'code',
      },
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: ['Home', 'Techniques'],
        locales: 'pt-BR',
      },
    },
    actions: { disable: true },
    interactions: { disable: true },
    a11y: { disable: true },
  },
}

export default preview
