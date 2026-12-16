import type { H3Event } from 'h3'
import { eq } from 'drizzle-orm'
import { db } from '../db/client'
import { articles } from '../db/schema'
import { parseArticleInput } from '../../shared/utils/article'
import { htmlToMarkdown } from './markdown'
import { httpError } from './httpError'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/** The article named by the `id` route parameter; 404 when there is none. */
export async function requireArticle(event: H3Event) {
  const id = getRouterParam(event, 'id') ?? ''
  const [article] = UUID.test(id) ? await db.select().from(articles).where(eq(articles.id, id)).limit(1) : []
  if (!article) throw httpError(404, 'El artículo no existe')
  return article
}

/** Validated request body as database columns. */
export async function readArticleValues(event: H3Event) {
  const parsed = parseArticleInput(await readBody(event))
  if (!parsed.ok) throw httpError(400, parsed.message)
  const { bodyHtml, ...fields } = parsed.value
  return { ...fields, body: htmlToMarkdown(bodyHtml) }
}

/** Turns a unique-index violation on the slug into a 409. */
export function rethrowSlugConflict(error: unknown): never {
  const { code, cause } = error as { code?: string, cause?: { code?: string } }
  if (code === '23505' || cause?.code === '23505') throw httpError(409, 'Ese slug ya está en uso')
  throw error
}
