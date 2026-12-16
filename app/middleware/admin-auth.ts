export default defineNuxtRouteMiddleware(async (to) => {
  const { isAdminAuthenticated, refresh } = useAdminAuth()
  await refresh()
  if (!isAdminAuthenticated.value) {
    return navigateTo({ path: '/admin/login', query: { redirect: to.fullPath } })
  }
})
