import { describe, it, expect } from 'vitest'
import { needsDatabase } from '../../server/utils/needsDatabase'

describe('needsDatabase', () => {
  it.each(['/', '/about', '/_nuxt/x.js', '/api/contact', '/administrator'])('%s needs no database', (p) =>
    expect(needsDatabase(p)).toBe(false))

  it.each(['/admin', '/admin/articles?x=1', '/api/admin/session', '/api/articles', '/api/articles/a'])('%s does', (p) =>
    expect(needsDatabase(p)).toBe(true))
})
