import { describe, it, expect, vi, beforeEach } from 'vitest'
import { translateArticle } from '../../server/lib/articles/translate'

const stream = vi.fn()
const ctor = vi.fn()
vi.mock('@anthropic-ai/sdk', () => ({
  Anthropic: class {
    messages = { stream }
    constructor(options: unknown) { ctor(options) }
  },
}))

const article = { title: 'Hola', description: null, body: 'Mundo' }
const reply = (text: string, stop_reason = 'end_turn') =>
  stream.mockReturnValue({ finalMessage: () => Promise.resolve({ stop_reason, content: [{ type: 'text', text }] }) })

describe('translateArticle', () => {
  beforeEach(() => {
    vi.unstubAllEnvs()
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key')
    vi.stubEnv('ANTHROPIC_BASE_URL', '')
    vi.stubEnv('NEWS_TRANSLATION_MODEL', '')
    vi.stubEnv('NEWS_TRANSLATION_MAX_TOKENS', '')
    stream.mockReset()
    ctor.mockReset()
    reply('{"title":"Hello","description":null,"body":"World"}')
  })

  it('translates from Spanish with the default model and limit', async () => {
    expect(await translateArticle(article, 'en')).toEqual({ title: 'Hello', description: null, body: 'World' })
    const request = stream.mock.calls[0]![0]
    expect(request.model).toBe('claude-sonnet-5-5')
    expect(request.max_tokens).toBe(32000)
    expect(request.system).toContain('from Spanish into English')
    expect(ctor).toHaveBeenCalledWith({ apiKey: 'test-key', baseURL: undefined })
  })

  it('honours the environment overrides', async () => {
    vi.stubEnv('NEWS_TRANSLATION_MODEL', 'claude-opus-5-5')
    vi.stubEnv('NEWS_TRANSLATION_MAX_TOKENS', '60000')
    await translateArticle(article, 'pt')
    expect(stream.mock.calls[0]![0]).toMatchObject({ model: 'claude-opus-5-5', max_tokens: 60000 })
    expect(stream.mock.calls[0]![0].system).toContain('into Brazilian Portuguese')
  })

  it('sends requests to ANTHROPIC_BASE_URL when it is set', async () => {
    vi.stubEnv('ANTHROPIC_BASE_URL', 'https://gateway.example.com')
    await translateArticle(article, 'en')
    expect(ctor).toHaveBeenCalledWith({ apiKey: 'test-key', baseURL: 'https://gateway.example.com' })
  })

  it('says so when no API key is configured', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', '')
    await expect(translateArticle(article, 'en')).rejects.toThrow('La traducción con IA no está configurada')
    expect(stream).not.toHaveBeenCalled()
  })

  it('reports a truncated or unreadable answer', async () => {
    reply('{"title":"He', 'max_tokens')
    await expect(translateArticle(article, 'en')).rejects.toThrow(/NEWS_TRANSLATION_MAX_TOKENS/)
    reply('not json')
    await expect(translateArticle(article, 'en')).rejects.toThrow('No se pudo leer la respuesta')
  })
})
