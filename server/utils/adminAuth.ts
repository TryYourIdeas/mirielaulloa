import type { H3Event } from 'h3'
import { parseAdminEmails } from './adminEmails'

/** Throws 401 unless the request carries an iam session for an address in ADMIN_EMAIL. */
export async function requireAdminSession(event: H3Event): Promise<{ email: string }> {
  const session = await getIamSession(event, 'admin')
  const email = session?.email.trim().toLowerCase()
  if (!email || !parseAdminEmails(process.env.ADMIN_EMAIL).includes(email)) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }
  return { email }
}
