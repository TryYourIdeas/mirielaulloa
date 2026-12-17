// Gated on an explicit opt-in variable rather than NODE_ENV, because the tests run a production build.
// Real deployments must never set ALLOW_ADMIN_TEST_LOGIN.
export default defineEventHandler(async (event) => {
  if (process.env.ALLOW_ADMIN_TEST_LOGIN !== 'true') {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  const email = (await readBody<{ email?: unknown }>(event))?.email
  if (typeof email !== 'string' || !email) {
    throw createError({ statusCode: 400, statusMessage: 'Email is required' })
  }

  await createIamSession(event, 'admin', {
    username: email,
    email,
    accessToken: 'test-access-token',
    refreshToken: 'test-refresh-token',
    accessTokenExpiresAt: Date.now() + 15 * 60 * 1000,
    appId: 'test-app-id',
  })
  return { success: true }
})
