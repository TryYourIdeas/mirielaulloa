import { and, desc, eq } from 'drizzle-orm'
import { db } from '../../db/client'
import { articles, articleTranslations } from '../../db/schema'
import { CATEGORIES, type Category } from '../../../shared/utils/article'
import { publicColumns, translationJoin, translationLocale } from '../../utils/publicArticles'

export default defineEventHandler(async (event) => {
  const { lang, category } = getQuery(event)
  const known = CATEGORIES.includes(category as Category) ? (category as Category) : null

  const rows = await db
    .select(publicColumns)
    .from(articles)
    .leftJoin(articleTranslations, translationJoin(translationLocale(lang)))
    .where(and(eq(articles.status, 'published'), known ? eq(articles.category, known) : undefined))
    .orderBy(desc(articles.publishedAt))

  return { articles: rows }
})
