import { eq } from 'drizzle-orm'
import { db } from '../../../../../db/client'
import { articleTranslations } from '../../../../../db/schema'
import { requireArticle } from '../../../../../utils/articleRequest'
import { toTranslationDto } from '../../../../../utils/translationRequest'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const { id } = await requireArticle(event)
  const rows = await db.select().from(articleTranslations).where(eq(articleTranslations.articleId, id))
  return { translations: rows.map(toTranslationDto) }
})
