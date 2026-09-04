import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ExperienceSection from '~/components/ExperienceSection.vue'

describe('ExperienceSection', () => {
  it('renders the skills list', async () => {
    const component = await mountSuspended(ExperienceSection)

    expect(component.text()).toContain('QGIS')
  })
})
