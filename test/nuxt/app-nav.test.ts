import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AppNav from '~/components/AppNav.vue'

describe('AppNav', () => {
  it('renders a link for every section', async () => {
    const component = await mountSuspended(AppNav)

    for (const label of ['GIS', 'Modeling', 'Experience', 'Publications', 'Contact']) {
      expect(component.text()).toContain(label)
    }
  })
})
