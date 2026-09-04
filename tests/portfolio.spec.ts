import { expect, test } from '@nuxt/test-utils/playwright'

test('nav links scroll to each section', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })

  const sections: Array<[string, string]> = [
    ['GIS', 'gis'],
    ['Modeling', 'modeling'],
    ['Experience', 'experience'],
    ['Publications', 'publications'],
    ['Contact', 'contact'],
  ]

  for (const [label, id] of sections) {
    await page.getByRole('link', { name: label }).click()
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
})

test('submits the contact form successfully', async ({ page, goto }) => {
  await page.route('**/api/contact', async (route) => {
    await route.fulfill({ status: 200, json: { ok: true } })
  })

  await goto('/', { waitUntil: 'hydration' })
  await page.locator('#contact-name').fill('Jane Doe')
  await page.locator('#contact-email').fill('jane@example.com')
  await page.locator('#contact-message').fill('Hello there')
  await page.getByRole('button', { name: 'Send message' }).click()

  await expect(page.locator('#contact').getByRole('status')).toContainText('Message sent')
})
