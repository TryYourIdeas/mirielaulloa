import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent } from 'vue'
import LanguageSwitch from '~/components/LanguageSwitch.vue'
import { useI18n } from '~/composables/useI18n'

const Harness = defineComponent({
  components: { LanguageSwitch },
  setup() {
    const { t } = useI18n()
    return { t }
  },
  template: `
    <div>
      <LanguageSwitch />
      <p data-testid="kicker">{{ t.hero.kicker }}</p>
    </div>
  `,
})

describe('LanguageSwitch', () => {
  it('renders ES/EN/PT tabs with ES active by default', async () => {
    const component = await mountSuspended(Harness)
    const tabs = component.findAll('[role="tab"]')

    expect(tabs.map((tab) => tab.text())).toEqual(['EN', 'ES', 'PT'])
    expect(tabs[1]!.attributes('aria-selected')).toBe('true')
    expect(component.find('[data-testid="kicker"]').text()).toContain('Geóloga')
  })

  it('switches the site copy when a language is selected', async () => {
    const component = await mountSuspended(Harness)
    const tabs = component.findAll('[role="tab"]')

    await tabs[2]!.trigger('click') // PT
    await nextTick()

    expect(component.find('[data-testid="kicker"]').text()).toContain('Especialista em SIG')
    expect(tabs[2]!.attributes('aria-selected')).toBe('true')

    await tabs[0]!.trigger('click') // EN
    await nextTick()

    expect(component.find('[data-testid="kicker"]').text()).toContain('GIS Specialist')
    expect(tabs[0]!.attributes('aria-selected')).toBe('true')
  })
})
