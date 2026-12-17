import { desc } from 'drizzle-orm'
import { db } from '../../../db/client'
import { articles } from '../../../db/schema'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const rows = await db
    .select({
      id: articles.id,
      slug: articles.slug,
      title: articles.title,
      description: articles.description,
      image: articles.image,
      category: articles.category,
      status: articles.status,
      updatedAt: articles.updatedAt,
    })
    .from(articles)
    .orderBy(desc(articles.updatedAt))
  return { articles: rows }
})
