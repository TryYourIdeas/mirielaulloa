import { describe, expect, it } from 'vitest'
import { validateContactPayload } from '../../server/utils/validateContact'

describe('validateContactPayload', () => {
  it('accepts a valid payload', () => {
    const result = validateContactPayload({
      name: 'Jane Doe',
      email: 'jane@example.com',
      message: 'Hello there',
    })

    expect(result).toEqual({ valid: true, errors: [] })
  })

  it('rejects a missing name', () => {
    const result = validateContactPayload({
      name: '',
      email: 'jane@example.com',
      message: 'Hello there',
    })

    expect(result.valid).toBe(false)
    expect(result.errors).toContain('name is required')
  })

  it('rejects an invalid email', () => {
    const result = validateContactPayload({
      name: 'Jane Doe',
      email: 'not-an-email',
      message: 'Hello there',
    })

    expect(result.valid).toBe(false)
    expect(result.errors).toContain('a valid email is required')
  })

  it('rejects a missing message', () => {
    const result = validateContactPayload({
      name: 'Jane Doe',
      email: 'jane@example.com',
      message: '   ',
    })

    expect(result.valid).toBe(false)
    expect(result.errors).toContain('message is required')
  })

  it('rejects a non-object body', () => {
    const result = validateContactPayload(null)

    expect(result.valid).toBe(false)
    expect(result.errors).toEqual(['Request body must be an object'])
  })
})
