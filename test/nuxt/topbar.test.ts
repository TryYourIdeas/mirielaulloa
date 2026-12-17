import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Topbar from '~/components/Topbar.vue'

const SECTION_HREFS = ['#areas', '#ai', '#maps', '#journey', '#publications']

describe('Topbar', () => {
  it('renders a desktop nav link for every section anchor', async () => {
    const component = await mountSuspended(Topbar)
    const nav = component.find('nav[aria-label="Main"]')

    for (const href of SECTION_HREFS) {
      expect(nav.find(`a[href="${href}"]`).exists()).toBe(true)
    }
  })

  it('links the "hire" call-to-action to the contact section', async () => {
    const component = await mountSuspended(Topbar)

    expect(component.find('nav[aria-label="Main"] a[href="#contact"]').exists()).toBe(true)
  })

  it('exposes an accessible language switch with the three languages', async () => {
    const component = await mountSuspended(Topbar)
    const tabs = component.findAll('nav[aria-label="Main"] button[role="tab"]')

    expect(tabs.map((tab) => tab.text())).toEqual(
      expect.arrayContaining(['EN', 'ES', 'PT']),
    )
  })

  it('opens and closes the mobile menu with the toggle button', async () => {
    const component = await mountSuspended(Topbar)
    const toggle = component.find('button[aria-label="Open menu"]')

    expect(toggle.exists()).toBe(true)
    expect(toggle.attributes('aria-expanded')).toBe('false')

    await toggle.trigger('click')
    expect(component.find('button[aria-label="Close menu"]').exists()).toBe(true)
    expect(component.find('button[aria-label="Close menu"]').attributes('aria-expanded')).toBe('true')
    expect(component.find('nav[aria-label="Mobile"]').exists()).toBe(true)

    await component.find('button[aria-label="Close menu"]').trigger('click')
    expect(component.find('button[aria-label="Open menu"]').exists()).toBe(true)
    expect(component.find('button[aria-label="Open menu"]').attributes('aria-expanded')).toBe('false')
  })

  it('points section links back to the home page from elsewhere, and links the articles', async () => {
    const component = await mountSuspended(Topbar, { route: '/articles' })
    const nav = component.find('nav[aria-label="Main"]')

    expect(nav.find('a[href="/#areas"]').exists()).toBe(true)
    expect(nav.find('a[href="/#contact"]').exists()).toBe(true)
    expect(nav.find('a[href="/articles"]').text()).toBe('Artículos')
  })
})

describe('Topbar atlas link', () => {
  it('leads to the rock atlas as a full page load, on desktop and mobile', async () => {
    const component = await mountSuspended(Topbar)

    expect(component.find('nav[aria-label="Main"] a[href="/insidethestone"]').text()).toBe('Atlas de rocas')
    expect(component.find('nav[aria-label="Mobile"] a[href="/insidethestone"]').exists()).toBe(true)
  })
})
