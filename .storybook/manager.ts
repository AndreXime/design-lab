import { addons } from 'storybook/manager-api'
import { SET_INDEX, STORY_MISSING } from 'storybook/internal/core-events'
import { create } from 'storybook/theming'

const HOME_ID = 'home--home'

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Design Lab',
    brandImage: '/logo.svg',
    brandUrl: `/?path=/docs/${HOME_ID}`,
    brandTarget: '_self',
  }),
})

addons.register('design-lab/default-home', (api) => {
  const openHomeIfNeeded = () => {
    const { storyId } = api.getUrlState()
    if (!storyId) {
      api.selectStory(HOME_ID)
    }
  }

  api.on(STORY_MISSING, () => {
    api.selectStory(HOME_ID)
  })
  api.on(SET_INDEX, openHomeIfNeeded)
})
