import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    controls: {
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
        order: ['Home', 'Techniques'],
      },
    },
  },
}

export default preview
