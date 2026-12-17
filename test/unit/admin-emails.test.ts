import { describe, it, expect } from 'vitest'
import { parseAdminEmails } from '../../server/utils/adminEmails'

describe('parseAdminEmails', () => {
  it('trims, lowercases and drops empty entries', () => {
    expect(parseAdminEmails(' A@x.com, b@y.com ,')).toEqual(['a@x.com', 'b@y.com'])
  })

  it('returns nobody when unset', () => {
    expect(parseAdminEmails(undefined)).toEqual([])
  })
})
