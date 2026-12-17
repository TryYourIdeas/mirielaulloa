import { and, eq, sql } from 'drizzle-orm'
import { articles, articleTranslations } from '../db/schema'

/** Spanish lives on the article itself, so only `en` and `pt` have something to join. */
export const translationLocale = (lang: unknown) => (lang === 'en' || lang === 'pt' ? lang : null)

export const translationJoin = (locale: 'en' | 'pt' | null) => and(
  eq(articleTranslations.articleId, articles.id),
  locale ? eq(articleTranslations.locale, locale) : sql`false`,
  eq(articleTranslations.status, 'published'),
)

export const publicColumns = {
  slug: articles.slug,
  title: sql<string>`coalesce(${articleTranslations.title}, ${articles.title})`,
  // A translation without a description must not borrow the Spanish one.
  description: sql<string | null>`case when ${articleTranslations.id} is null then ${articles.description} else ${articleTranslations.description} end`,
  image: articles.image,
  category: articles.category,
  publishedAt: articles.publishedAt,
}
