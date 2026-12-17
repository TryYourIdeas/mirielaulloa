import { subscribeTaskEvents } from '../../../lib/tasks/events'

const HEARTBEAT_MS = 25_000

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)

  const stream = createEventStream(event)
  const unsubscribe = subscribeTaskEvents((taskEvent) => {
    void stream.push({ event: 'task.updated', data: JSON.stringify(taskEvent) })
  })
  // Keeps proxies from closing an idle connection.
  const heartbeat = setInterval(() => void stream.push({ event: 'heartbeat', data: '' }), HEARTBEAT_MS)

  stream.onClosed(async () => {
    clearInterval(heartbeat)
    unsubscribe()
    await stream.close()
  })
  return stream.send()
})
