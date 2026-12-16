import { and, eq, sql } from 'drizzle-orm'
import { db } from '../../db/client'
import { articles, articleTranslations } from '../../db/schema'
import { publicColumns, translationJoin, translationLocale } from '../../utils/publicArticles'
import { markdownToHtml } from '../../utils/markdown'
import { httpError } from '../../utils/httpError'

export default defineEventHandler(async (event) => {
  const [row] = await db
    .select({
      ...publicColumns,
      author: articles.author,
      body: sql<string>`coalesce(${articleTranslations.body}, ${articles.body})`,
    })
    .from(articles)
    .leftJoin(articleTranslations, translationJoin(translationLocale(getQuery(event).lang)))
    .where(and(eq(articles.slug, getRouterParam(event, 'slug') ?? ''), eq(articles.status, 'published')))
    .limit(1)

  if (!row) throw httpError(404, 'El artículo no existe')
  const { body, ...article } = row
  return { ...article, bodyHtml: markdownToHtml(body) }
})
