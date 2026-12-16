import { db } from '../../../db/client'
import { articles } from '../../../db/schema'
import { readArticleValues, rethrowSlugConflict } from '../../../utils/articleRequest'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const values = await readArticleValues(event)
  try {
    const [created] = await db
      .insert(articles)
      .values({ ...values, publishedAt: values.status === 'published' ? new Date() : null })
      .returning({ id: articles.id })
    return { article: created! }
  } catch (error) {
    rethrowSlugConflict(error)
  }
})
