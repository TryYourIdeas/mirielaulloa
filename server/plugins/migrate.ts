import { runMigrations } from '../utils/migrate'
import { needsDatabase } from '../utils/needsDatabase'

/** Applies pending migrations before the first request that needs the database. */
export default defineNitroPlugin((nitroApp) => {
  let migration: Promise<void> | null = null

  nitroApp.hooks.hook('request', async (event) => {
    if (getHeader(event, 'x-nitro-prerender') || !needsDatabase(event.path)) return

    // Nitro only logs errors thrown from this hook, so a failure is reported here and the route then
    // fails on its own query.
    migration ??= runMigrations(useStorage('assets:migrations')).catch((error) => {
      console.error('Database migration failed:', error)
      migration = null // retry on the next request
    })
    await migration
  })
})
