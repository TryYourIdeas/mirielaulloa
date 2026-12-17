import { Anthropic } from '@anthropic-ai/sdk'
import { errorLog } from '../../utils/log'

const LANGUAGES = { en: 'English', pt: 'Brazilian Portuguese' } as const
const DEFAULT_MODEL = 'claude-sonnet-5-5'
const DEFAULT_MAX_TOKENS = 32000

export interface ArticleText {
  title: string
  description: string | null
  body: string
}

const systemPrompt = (language: string) => `You are a professional translator for a geologist's website, covering geology, mineral exploration, GIS and artificial intelligence.
Translate the article from Spanish into ${language}.

Rules:
- Keep the Markdown structure (headings, lists, links, bold/italic, code) exactly as is.
- Do not translate URLs, code, or product, place and brand names.
- Use the established geological and GIS terminology of the target language, in a clear, professional tone.
- Respond with only a JSON object: {"title": string, "description": string | null, "body": string}. No preamble, no code fences.`

function maxTokens(): number {
  const value = Number(process.env.NEWS_TRANSLATION_MAX_TOKENS)
  return Number.isInteger(value) && value > 0 ? value : DEFAULT_MAX_TOKENS
}

export async function translateArticle(article: ArticleText, locale: keyof typeof LANGUAGES): Promise<ArticleText> {
  if (!process.env.ANTHROPIC_API_KEY) throw new Error('La traducción con IA no está configurada')

  const limit = maxTokens()
  const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
    baseURL: process.env.ANTHROPIC_BASE_URL || undefined,
  })
  const response = await client.messages.stream({
    model: process.env.NEWS_TRANSLATION_MODEL || DEFAULT_MODEL,
    max_tokens: limit,
    system: systemPrompt(LANGUAGES[locale]),
    messages: [{ role: 'user', content: JSON.stringify(article) }],
  }).finalMessage()

  if (response.stop_reason === 'max_tokens') {
    throw new Error(`La traducción se cortó: el artículo supera el límite de ${limit} tokens. Sube NEWS_TRANSLATION_MAX_TOKENS.`)
  }

  const text = response.content.flatMap((block) => (block.type === 'text' ? [block.text] : [])).join('').trim()
  try {
    const parsed = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, '')) as ArticleText
    if (typeof parsed.title !== 'string' || typeof parsed.body !== 'string') throw new Error('missing fields')
    return { title: parsed.title, description: parsed.description ?? null, body: parsed.body }
  } catch (error) {
    errorLog('Could not parse the translation', { locale, error })
    throw new Error('No se pudo leer la respuesta de la IA', { cause: error })
  }
}
