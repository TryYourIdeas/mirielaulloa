import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import HeroSection from '~/components/HeroSection.vue'

describe('HeroSection', () => {
  it('renders the name and title', async () => {
    const component = await mountSuspended(HeroSection)

    expect(component.text()).toContain('Miriela Ulloa')
    expect(component.text()).toContain('Geologist')
  })
})
