import { startTaskRuntime, stopTaskRuntime } from '../lib/tasks/runtime'
import { needsDatabase } from '../utils/needsDatabase'
import { errorLog } from '../utils/log'

export default defineNitroPlugin((nitroApp) => {
  // Registered after the migration plugin (alphabetical), so the tables exist by now.
  nitroApp.hooks.hook('request', async (event) => {
    if (getHeader(event, 'x-nitro-prerender') || !needsDatabase(event.path)) return
    // Not awaited: an unreachable database must not hold the request open.
    startTaskRuntime().catch((error) => errorLog('Failed to start the background task runtime:', error))
  })
  nitroApp.hooks.hook('close', () => stopTaskRuntime())
})
