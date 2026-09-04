import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ModelingSection from '~/components/ModelingSection.vue'

describe('ModelingSection', () => {
  it('renders the section heading', async () => {
    const component = await mountSuspended(ModelingSection)

    expect(component.text()).toContain('Deposit Modeling')
  })
})
