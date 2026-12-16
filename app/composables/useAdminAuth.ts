interface AdminSessionResponse {
  authenticated: boolean
  email: string | null
}

export function useAdminAuth() {
  const isAdminAuthenticated = useState<boolean>('admin-authenticated', () => false)
  const adminEmail = useState<string | null>('admin-email', () => null)
  // Forwards the visitor's cookies when this runs during server rendering.
  const requestFetch = useRequestFetch()

  async function refresh() {
    const data = await requestFetch<AdminSessionResponse>('/api/admin/session')
    isAdminAuthenticated.value = data.authenticated
    adminEmail.value = data.email
  }

  async function logout() {
    await $fetch('/api/admin/auth/iam/logout', { method: 'POST' })
    isAdminAuthenticated.value = false
    adminEmail.value = null
    await navigateTo('/admin/login')
  }

  return { isAdminAuthenticated, adminEmail, refresh, logout }
}
