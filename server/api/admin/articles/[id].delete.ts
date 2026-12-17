import { eq } from 'drizzle-orm'
import { db } from '../../../db/client'
import { articles } from '../../../db/schema'
import { requireArticle } from '../../../utils/articleRequest'
import { deleteTasksForRef } from '../../../lib/tasks/store'
import { publishTaskEvent } from '../../../lib/tasks/events'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const { id } = await requireArticle(event)
  await db.delete(articles).where(eq(articles.id, id))
  // Tasks have no foreign key to the article.
  for (const task of await deleteTasksForRef('article', id)) {
    publishTaskEvent({ id: task.id, type: task.type, status: 'processed' })
  }
  return { success: true }
})
