import { describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { $fetch } from 'ofetch'
import ContactForm from '~/components/ContactForm.vue'

vi.mock('ofetch', () => ({ $fetch: vi.fn() }))

describe('ContactForm', () => {
  it('renders labeled fields for name, email, and message', async () => {
    const component = await mountSuspended(ContactForm)

    expect(component.find('label[for="contact-name"]').exists()).toBe(true)
    expect(component.find('#contact-name').exists()).toBe(true)
    expect(component.find('label[for="contact-email"]').exists()).toBe(true)
    expect(component.find('#contact-email').exists()).toBe(true)
    expect(component.find('label[for="contact-message"]').exists()).toBe(true)
    expect(component.find('#contact-message').exists()).toBe(true)
  })

  it('shows a success message after a successful submit', async () => {
    vi.mocked($fetch).mockResolvedValue({ ok: true })

    const component = await mountSuspended(ContactForm)
    await component.find('#contact-name').setValue('Jane Doe')
    await component.find('#contact-email').setValue('jane@example.com')
    await component.find('#contact-message').setValue('Hello there')
    await component.find('form').trigger('submit')
    await flushPromises()

    expect(component.find('[role="status"]').exists()).toBe(true)
    expect(component.find('[role="status"]').text()).toContain('enviado')
  })

  it('shows an error message when the submit fails', async () => {
    vi.mocked($fetch).mockRejectedValue(new Error('network error'))

    const component = await mountSuspended(ContactForm)
    await component.find('#contact-name').setValue('Jane Doe')
    await component.find('#contact-email').setValue('jane@example.com')
    await component.find('#contact-message').setValue('Hello there')
    await component.find('form').trigger('submit')
    await flushPromises()

    expect(component.find('[role="alert"]').exists()).toBe(true)
  })
})
