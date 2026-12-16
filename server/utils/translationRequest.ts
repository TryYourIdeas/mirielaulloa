import type { H3Event } from 'h3'
import { httpError } from './httpError'
import { markdownToHtml } from './markdown'
import type { articleTranslations } from '../db/schema'

export function requireLocale(event: H3Event): 'en' | 'pt' {
  const locale = getRouterParam(event, 'locale')
  if (locale !== 'en' && locale !== 'pt') throw httpError(400, 'Idioma no admitido')
  return locale
}

export function toTranslationDto(row: typeof articleTranslations.$inferSelect) {
  return {
    locale: row.locale,
    title: row.title,
    description: row.description,
    bodyHtml: markdownToHtml(row.body),
    status: row.status,
    updatedAt: row.updatedAt,
  }
}
