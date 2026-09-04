import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import PublicationsSection from '~/components/PublicationsSection.vue'

describe('PublicationsSection', () => {
  it('renders a link for each publication', async () => {
    const component = await mountSuspended(PublicationsSection)
    const links = component.findAll('a')

    expect(links.length).toBeGreaterThanOrEqual(3)
  })
})
