import { validateContactPayload } from '../utils/validateContact'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { valid, errors } = validateContactPayload(body)

  if (!valid) {
    throw createError({ statusCode: 400, statusMessage: errors.join(', ') })
  }

  const config = useRuntimeConfig()

  if (!config.contactApiEndpoint) {
    throw createError({ statusCode: 500, statusMessage: 'Contact endpoint is not configured' })
  }

  const { name, email, message } = body as { name: string, email: string, message: string }

  try {
    await $fetch(config.contactApiEndpoint, {
      method: 'POST',
      headers: config.contactApiKey
        ? { Authorization: `Bearer ${config.contactApiKey}` }
        : undefined,
      body: { name, email, message, company: 'mirielaulloa.com contact form' },
    })
  } catch {
    throw createError({ statusCode: 502, statusMessage: 'Failed to deliver message' })
  }

  return { ok: true }
})
