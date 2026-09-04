import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import GisGallery from '~/components/GisGallery.vue'

describe('GisGallery', () => {
  it('renders 6 indicator buttons and switches the active image on click', async () => {
    const component = await mountSuspended(GisGallery)
    const indicators = component.findAll('button[aria-label^="Show image"]')

    expect(indicators).toHaveLength(6)
    expect(indicators[0]!.attributes('aria-current')).toBe('true')

    await indicators[2]!.trigger('click')

    expect(indicators[2]!.attributes('aria-current')).toBe('true')
    expect(indicators[0]!.attributes('aria-current')).toBe('false')
  })
})
