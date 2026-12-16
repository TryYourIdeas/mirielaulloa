export const CATEGORIES = ['geology', 'exploration', 'gis', 'ai', 'news'] as const
export type Category = (typeof CATEGORIES)[number]
export type Lang = 'es' | 'en' | 'pt'
export type ArticleStatus = 'draft' | 'published'

export interface ArticleInput {
  title: string
  slug: string
  description: string | null
  image: string | null
  author: string | null
  category: Category
  status: ArticleStatus
  bodyHtml: string
}

export function slugify(title: string): string {
  return title
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** The editor sends markup such as `<p><br></p>` when nothing was written. */
export function hasContent(html: string): boolean {
  return /<img\b/i.test(html) || html.replace(/<[^>]*>|&nbsp;/g, '').trim().length > 0
}

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

export function parseArticleInput(body: unknown): { ok: true, value: ArticleInput } | { ok: false, message: string } {
  const input = (body ?? {}) as Record<string, unknown>
  const title = text(input.title)
  const slug = text(input.slug)
  const bodyHtml = text(input.bodyHtml)
  const category = text(input.category) || 'news'

  if (!title) return { ok: false, message: 'El título es obligatorio' }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return { ok: false, message: 'El slug solo admite minúsculas, números y guiones' }
  if (!hasContent(bodyHtml)) return { ok: false, message: 'El texto del artículo es obligatorio' }
  if (!(CATEGORIES as readonly string[]).includes(category)) return { ok: false, message: 'Categoría desconocida' }

  return {
    ok: true,
    value: {
      title,
      slug,
      bodyHtml,
      description: text(input.description) || null,
      image: text(input.image) || null,
      author: text(input.author) || null,
      category: category as Category,
      status: input.status === 'published' ? 'published' : 'draft',
    },
  }
}
