export interface ContactPayload {
  name: string
  email: string
  message: string
}

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContactPayload(body: unknown): ValidationResult {
  const errors: string[] = []

  if (typeof body !== 'object' || body === null) {
    return { valid: false, errors: ['Request body must be an object'] }
  }

  const { name, email, message } = body as Record<string, unknown>

  if (typeof name !== 'string' || name.trim().length === 0) {
    errors.push('name is required')
  }
  if (typeof email !== 'string' || !EMAIL_PATTERN.test(email)) {
    errors.push('a valid email is required')
  }
  if (typeof message !== 'string' || message.trim().length === 0) {
    errors.push('message is required')
  }

  return { valid: errors.length === 0, errors }
}
