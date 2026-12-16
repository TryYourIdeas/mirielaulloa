import { requireAdminSession } from '../../utils/adminAuth'

export default defineEventHandler(async (event) => {
  try {
    const { email } = await requireAdminSession(event)
    return { authenticated: true, email }
  } catch (error) {
    if ((error as { statusCode?: number }).statusCode !== 401) throw error
    return { authenticated: false, email: null }
  }
})
