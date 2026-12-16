import { eq } from 'drizzle-orm'
import { db } from '../../../db/client'
import { articles } from '../../../db/schema'
import { requireArticle } from '../../../utils/articleRequest'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const { id } = await requireArticle(event)
  await db.delete(articles).where(eq(articles.id, id))
  return { success: true }
})
