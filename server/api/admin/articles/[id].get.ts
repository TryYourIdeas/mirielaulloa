import { requireArticle } from '../../../utils/articleRequest'
import { markdownToHtml } from '../../../utils/markdown'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const { body, ...article } = await requireArticle(event)
  return { ...article, bodyHtml: markdownToHtml(body) }
})
