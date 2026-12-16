// nuxt-iam-client's own plugin prepares its session table on EVERY request, so with the database down
// every page, the home page included, would wait on a connection attempt. nuxt.config.ts removes that
// registration; this runs the same code only for requests that need the database.
import iamMigratePlugin from 'nuxt-iam-client/src/runtime/server/plugins/migrate'
import { needsDatabase } from '../utils/needsDatabase'

export default defineNitroPlugin((nitroApp) => {
  let onRequest: ((event: unknown) => Promise<void>) | undefined

  iamMigratePlugin({
    hooks: { hook: (_name: string, handler: (event: unknown) => Promise<void>) => { onRequest = handler } },
  } as never)

  nitroApp.hooks.hook('request', async (event) => {
    if (needsDatabase(event.path)) await onRequest?.(event)
  })
})
