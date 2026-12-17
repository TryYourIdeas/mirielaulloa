import { expect, test } from '@nuxt/test-utils/playwright'

const NAV_SECTIONS: Array<[string, string]> = [
  ['#areas', 'areas'],
  ['#ai', 'ai'],
  ['#maps', 'maps'],
  ['#journey', 'journey'],
  ['#publications', 'publications'],
]

test('renders the redesigned single-page site with all sections', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })

  await expect(page).toHaveTitle(/Miriela Ulloa/)

  for (const [, id] of NAV_SECTIONS) {
    await expect(page.locator(`#${id}`)).toBeVisible()
  }
  await expect(page.locator('#contact')).toBeVisible()
  await expect(page.locator('#contact-form')).toBeVisible()

  // New design hero asset loads
  await expect(page.locator('#top img[src="/images/hero-geologist.jpg"]')).toBeVisible()
})

test('topbar links scroll to each section', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })

  for (const [href, id] of NAV_SECTIONS) {
    await page.locator('header nav[aria-label="Main"] a[href="' + href + '"]').click()
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
})

test('language switch updates the document language and the copy', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })

  await page.locator('header').getByRole('tab', { name: 'PT' }).click()

  await expect(page.locator('html')).toHaveAttribute('lang', 'pt')
  await expect(page.locator('h1')).toContainText(/Da rocha ao/i)

  await page.locator('header').getByRole('tab', { name: 'EN' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('h1')).toContainText(/From the rock to/i)
})

test('submits the contact form successfully', async ({ page, goto }) => {
  await page.route('**/api/contact', async (route) => {
    await route.fulfill({ status: 200, json: { ok: true } })
  })

  await goto('/', { waitUntil: 'hydration' })

  await page.locator('#contact-name').fill('Jane Doe')
  await page.locator('#contact-email').fill('jane@example.com')
  await page.locator('#contact-message').fill('Hello there')
  await page.locator('#contact-form button[type="submit"]').click()

  await expect(page.locator('#contact-form [role="status"]')).toBeVisible()
  await expect(page.locator('#contact-form [role="status"]')).toContainText(/enviad|sent/i)
})

test('content-driven pages still render (e.g. /about)', async ({ page, goto }) => {
  await goto('/about', { waitUntil: 'hydration' })

  await expect(page.locator('body')).toContainText('About Content Version 3')
})

test("uses the site's own favicon", async ({ page, goto }) => {
  await goto("/", { waitUntil: "hydration" });
  await expect(page.locator('head link[rel="icon"]').last()).toHaveAttribute("href", "/favicon.ico");
  expect((await page.request.get("/favicon.ico")).ok()).toBe(true);
});

test("opens the rock atlas from the menu, in the visitor's language, with a way back", async ({ page, goto }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await goto("/", { waitUntil: "hydration" });
  await page.locator('nav[aria-label="Main"]').getByRole("button", { name: /^PT$/i }).or(page.locator('nav[aria-label="Main"]').getByRole("tab", { name: /^PT$/i })).click();
  await page.locator('nav[aria-label="Main"] a[href="/insidethestone"]').click();

  await expect(page).toHaveURL(/\/insidethestone$/);
  await expect(page.locator("html")).toHaveAttribute("lang", /^pt/);
  await expect(page.locator(".rockcard").first()).toBeVisible();

  await page.locator(".language-switch").getByRole("button", { name: "EN" }).click();
  await page.locator('a[data-home]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", /^en/);
  await expect(page.locator('nav[aria-label="Main"] a[href="/insidethestone"]')).toHaveText("Rock atlas");
});
