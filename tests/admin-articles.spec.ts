import { createServer, type Server } from 'node:http'
import { expect, test } from '@nuxt/test-utils/playwright'
import { resetDatabase } from '../test/database'

const DRAFT = { title: 'Lithium in the Andes', description: 'A short note', body: '## Salt flats\n\n- brine\n- clay' }

/** Answers like the Anthropic streaming API, so the whole draft flow runs without a key. */
function fakeAnthropic(delayMs = 0): Promise<Server> {
  const events: [string, unknown][] = [
    ['message_start', { type: 'message_start', message: { id: 'm', type: 'message', role: 'assistant', content: [], model: 'fake', stop_reason: null, usage: { input_tokens: 1, output_tokens: 1 } } }],
    ['content_block_start', { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } }],
    ['content_block_delta', { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: JSON.stringify(DRAFT) } }],
    ['content_block_stop', { type: 'content_block_stop', index: 0 }],
    ['message_delta', { type: 'message_delta', delta: { stop_reason: 'end_turn' }, usage: { output_tokens: 1 } }],
    ['message_stop', { type: 'message_stop' }],
  ]
  const server = createServer((_request, response) => {
    setTimeout(() => {
      response.writeHead(200, { 'content-type': 'text/event-stream' })
      response.end(events.map(([name, data]) => `event: ${name}\ndata: ${JSON.stringify(data)}\n\n`).join(''))
    }, delayMs)
  })
  return new Promise((resolve) => server.listen(4599, '127.0.0.1', () => resolve(server)))
}

// Both tests use the one database and the fake AI's port.
test.describe.configure({ mode: 'serial' })

let ai: Server
test.beforeAll(async () => {
  await resetDatabase()
  ai = await fakeAnthropic()
})
test.afterAll(() => { ai.close() })

test('writes, translates, publishes and deletes an article', async ({ page, goto }) => {
  test.setTimeout(120_000)
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(error.message))

  await goto('/admin/login', { waitUntil: 'hydration' })
  await page.request.post('/api/admin/auth/iam/test-login', { data: { email: 'admin@example.com' } })

  await goto('/admin/articles', { waitUntil: 'hydration' })
  await expect(page.getByText('Todavía no hay artículos.')).toBeVisible()
  await page.getByRole('link', { name: 'Nuevo artículo' }).click()

  // Each language tab has its own fields with the same labels.
  const es = page.locator('#panel-es')
  await es.getByLabel('Título', { exact: true }).fill('Litio en los Andes')
  await expect(es.getByLabel('Slug', { exact: true })).toHaveValue('litio-en-los-andes')
  await es.getByLabel('Categoría', { exact: true }).selectOption('gis')
  const editor = page.locator('#panel-es .ql-editor')
  await editor.click()
  await page.locator('#panel-es button.ql-list[value="bullet"]').click()
  await page.keyboard.type('salmuera')
  await page.keyboard.press('Enter')
  await page.keyboard.type('arcilla')
  await es.getByRole('button', { name: 'Guardar', exact: true }).click()
  await expect(page).toHaveURL(/\/admin\/articles\/[0-9a-f-]{36}$/)
  const adminUrl = new URL(page.url()).pathname

  // Bullets survive the round trip through Markdown and back into the editor.
  await goto(adminUrl, { waitUntil: 'hydration' })
  await expect(page.locator('#panel-es .ql-editor li[data-list="bullet"]')).toHaveText(['salmuera', 'arcilla'])

  // A draft is not public.
  await goto('/articles/litio-en-los-andes', { waitUntil: 'commit' })
  await expect(page.locator('body')).toContainText('Page not found')

  await goto(adminUrl, { waitUntil: 'hydration' })
  await es.getByLabel('Estado', { exact: true }).selectOption('published')
  await es.getByRole('button', { name: 'Guardar', exact: true }).click()
  await expect(es.getByRole('button', { name: 'Guardado' })).toBeVisible()

  // A reload shows what was saved, and saving again changes nothing.
  await goto(adminUrl, { waitUntil: 'hydration' })
  await expect(es.getByLabel('Estado', { exact: true })).toHaveValue('published')
  await expect(es.getByLabel('Categoría', { exact: true })).toHaveValue('gis')
  await es.getByLabel('Autor', { exact: true }).fill('Miriela')
  await es.getByRole('button', { name: 'Guardar', exact: true }).click()
  await expect(es.getByRole('button', { name: 'Guardado' })).toBeVisible()

  await goto('/articles/litio-en-los-andes', { waitUntil: 'hydration' })
  await expect(page.locator('.article-body li')).toHaveText(['salmuera', 'arcilla'])

  await goto('/articles', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'Litio en los Andes' })).toBeVisible()

  // AI draft: generated, loaded into the editor, published by a person.
  await goto(adminUrl, { waitUntil: 'hydration' })
  await page.getByRole('tab', { name: 'English' }).click()
  const panel = page.locator('#panel-en')
  await panel.getByRole('button', { name: 'Generar borrador con IA desde el español' }).click()
  await expect(panel.getByLabel('Título', { exact: true })).toHaveValue(DRAFT.title, { timeout: 30_000 })
  await expect(panel.locator('.ql-editor')).toContainText('Salt flats')
  await panel.getByLabel('Estado', { exact: true }).selectOption('published')
  await panel.getByRole('button', { name: 'Guardar traducción' }).click()
  await expect(panel.getByText('Traducción guardada.')).toBeVisible()

  await page.context().addCookies([{ name: 'mus-lang', value: 'en', url: page.url() }])
  await goto('/articles/litio-en-los-andes', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { level: 1, name: DRAFT.title })).toBeVisible()
  await expect(page.locator('.article-body li')).toHaveText(['brine', 'clay'])

  await goto('/admin/articles', { waitUntil: 'hydration' })
  page.once('dialog', (dialog) => dialog.accept())
  await page.getByRole('button', { name: 'Eliminar' }).click()
  await expect(page.getByText('Todavía no hay artículos.')).toBeVisible()

  expect(problems).toEqual([])
})

test('keeps what was written: nested lists, pasted formatting, the lock and leaving', async ({ page, goto }) => {
  test.setTimeout(120_000)
  await goto('/admin/login', { waitUntil: 'hydration' })
  await page.request.post('/api/admin/auth/iam/test-login', { data: { email: 'admin@example.com' } })
  await goto('/admin/articles/new', { waitUntil: 'hydration' })
  const es = page.locator('#panel-es')
  const editor = es.locator('.ql-editor')
  await es.getByLabel('Título', { exact: true }).fill('Arcillas')

  // Formatting that saving cannot keep is dropped as it is pasted, not silently later.
  await editor.click()
  await editor.evaluate((element) => {
    const clipboardData = new DataTransfer()
    clipboardData.setData('text/html', '<p><u>sub</u> <s>tachado</s> <img src="data:image/png;base64,AAAA"></p>')
    element.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }))
  })
  await expect(editor).toContainText('tachado')
  await expect(editor.locator('u, s, img')).toHaveCount(0)

  await page.keyboard.press('Control+a')
  await page.keyboard.press('Delete')
  await es.locator('button.ql-list[value="bullet"]').click()
  await page.keyboard.type('minerales')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await page.keyboard.type('caolinita')
  await es.getByRole('button', { name: 'Guardar', exact: true }).click()
  await expect(page).toHaveURL(/\/admin\/articles\/[0-9a-f-]{36}$/)
  const adminUrl = new URL(page.url()).pathname

  await goto(adminUrl, { waitUntil: 'hydration' })
  await expect(editor.locator('li.ql-indent-1')).toHaveText('caolinita')

  // Nothing changed yet, so leaving asks nothing; after typing it does, and "cancel" stays.
  const dialogs: string[] = []
  page.on('dialog', (dialog) => { dialogs.push(dialog.message()); void dialog.dismiss() })
  const crumb = page.getByRole('navigation', { name: 'Ruta' }).getByRole('link', { name: 'Artículos' })
  await crumb.click()
  await expect(page).toHaveURL(/\/admin\/articles$/)
  expect(dialogs).toEqual([])

  await goto(adminUrl, { waitUntil: 'hydration' })
  await es.getByLabel('Autor', { exact: true }).fill('Miriela')
  await crumb.click()
  await expect.poll(() => dialogs.length).toBe(1)
  await expect(es.getByLabel('Autor', { exact: true })).toHaveValue('Miriela')
  await es.getByRole('button', { name: 'Guardar', exact: true }).click()
  await expect(es.getByRole('button', { name: 'Guardado' })).toBeVisible()

  // The language is locked while its draft is generated, body included, and opens again after.
  await page.getByRole('tab', { name: 'English' }).click()
  const panel = page.locator('#panel-en')
  ai.close()
  ai = await fakeAnthropic(3000)
  await panel.getByRole('button', { name: 'Generar borrador con IA desde el español' }).click()
  await expect(panel.locator('.ql-editor')).toHaveAttribute('contenteditable', 'false')
  await goto(adminUrl, { waitUntil: 'hydration' })
  await page.getByRole('tab', { name: 'English' }).click()
  await expect(panel.locator('.ql-editor')).toHaveAttribute('contenteditable', 'false')
  await expect(panel.getByLabel('Título', { exact: true })).toHaveValue(DRAFT.title, { timeout: 30_000 })
  await expect(panel.locator('.ql-editor')).toHaveAttribute('contenteditable', 'true')
})
