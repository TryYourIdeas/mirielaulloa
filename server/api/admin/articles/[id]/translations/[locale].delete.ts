import { and, eq } from 'drizzle-orm'
import { db } from '../../../../../db/client'
import { articleTranslations } from '../../../../../db/schema'
import { requireArticle } from '../../../../../utils/articleRequest'
import { httpError } from '../../../../../utils/httpError'
import { requireLocale } from '../../../../../utils/translationRequest'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const locale = requireLocale(event)
  const { id } = await requireArticle(event)
  const deleted = await db
    .delete(articleTranslations)
    .where(and(eq(articleTranslations.articleId, id), eq(articleTranslations.locale, locale)))
    .returning({ id: articleTranslations.id })
  if (!deleted.length) throw httpError(404, 'Esa traducción no existe')
  return { success: true }
})
