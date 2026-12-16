import { describe, it, expect, beforeEach } from 'vitest'
import { registerTaskHandler, getTaskHandler, clearTaskHandlers } from '../../server/lib/tasks/registry'

describe('task handler registry', () => {
  beforeEach(() => clearTaskHandlers())

  it('returns the registered handler and its timeout', () => {
    const handler = async () => ({})
    registerTaskHandler('demo', handler, { timeoutMs: 1234 })
    expect(getTaskHandler('demo')).toEqual({ handler, timeoutMs: 1234 })
  })

  it('returns undefined for an unknown type', () => {
    expect(getTaskHandler('nope')).toBeUndefined()
  })

  it('refuses to register the same type twice', () => {
    registerTaskHandler('demo', async () => ({}))
    expect(() => registerTaskHandler('demo', async () => ({}))).toThrow(/already registered/)
  })
})
