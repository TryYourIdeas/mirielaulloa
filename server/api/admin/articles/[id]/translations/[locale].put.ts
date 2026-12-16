import { db } from '../../../../../db/client'
import { articleTranslations } from '../../../../../db/schema'
import { hasContent } from '../../../../../../shared/utils/article'
import { requireArticle } from '../../../../../utils/articleRequest'
import { htmlToMarkdown } from '../../../../../utils/markdown'
import { httpError } from '../../../../../utils/httpError'
import { requireLocale, toTranslationDto } from '../../../../../utils/translationRequest'
import { hasActiveRunningTask, markProcessed } from '../../../../../lib/tasks/store'
import { publishTaskEvent } from '../../../../../lib/tasks/events'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const locale = requireLocale(event)
  const { id } = await requireArticle(event)

  const input = (await readBody<Record<string, unknown>>(event)) ?? {}
  const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
  const title = text(input.title)
  const bodyHtml = text(input.bodyHtml)
  if (!title || !hasContent(bodyHtml)) throw httpError(400, 'El título y el texto son obligatorios')

  if (await hasActiveRunningTask('article', id, locale)) {
    throw httpError(409, 'Se está generando un borrador para este idioma. Espera a que termine.')
  }

  const values = {
    title,
    description: text(input.description) || null,
    body: htmlToMarkdown(bodyHtml),
    status: input.status === 'published' ? ('published' as const) : ('draft' as const),
    updatedAt: new Date(),
  }
  const [row] = await db
    .insert(articleTranslations)
    .values({ articleId: id, locale, ...values })
    .onConflictDoUpdate({ target: [articleTranslations.articleId, articleTranslations.locale], set: values })
    .returning()

  // Saving closes the AI draft that was waiting for review.
  for (const task of await markProcessed('article', id, locale)) {
    publishTaskEvent({ id: task.id, type: task.type, status: 'processed' })
  }

  return { translation: toTranslationDto(row!) }
})
