import { eq } from 'drizzle-orm'
import { db } from '../../../db/client'
import { articles } from '../../../db/schema'
import { readArticleValues, requireArticle, rethrowSlugConflict } from '../../../utils/articleRequest'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const existing = await requireArticle(event)
  const values = await readArticleValues(event)
  // Only a change to the text makes translations stale, not publishing or a new picture.
  const textChanged = values.title !== existing.title || values.description !== existing.description || values.body !== existing.body
  try {
    const [updated] = await db
      .update(articles)
      .set({
        ...values,
        publishedAt: existing.publishedAt ?? (values.status === 'published' ? new Date() : null),
        updatedAt: new Date(),
        ...(textChanged ? { textUpdatedAt: new Date() } : {}),
      })
      .where(eq(articles.id, existing.id))
      .returning({ id: articles.id, updatedAt: articles.updatedAt, textUpdatedAt: articles.textUpdatedAt })
    return { article: updated! }
  } catch (error) {
    rethrowSlugConflict(error)
  }
})
