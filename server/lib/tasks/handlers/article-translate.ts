import { eq } from 'drizzle-orm'
import { db } from '../../../db/client'
import { articles } from '../../../db/schema'
import { markdownToHtml } from '../../../utils/markdown'
import { translateArticle } from '../../articles/translate'
import type { TaskHandler } from '../types'

export const ARTICLE_TRANSLATE_TASK = 'article.translate'

/** Translates the saved Spanish article; the result is `{ title, description, bodyHtml }`. */
export const articleTranslateHandler: TaskHandler = async (task) => {
  const { articleId, locale } = task.payload as { articleId?: string, locale?: string }
  if (locale !== 'en' && locale !== 'pt') throw new Error(`Unsupported translation locale: ${String(locale)}`)

  const [article] = await db.select().from(articles).where(eq(articles.id, String(articleId))).limit(1)
  if (!article) throw new Error('El artículo no existe')

  const result = await translateArticle({ title: article.title, description: article.description, body: article.body }, locale)
  return { title: result.title, description: result.description, bodyHtml: markdownToHtml(result.body) }
}
