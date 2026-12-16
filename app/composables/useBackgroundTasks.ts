import { computed, toValue, type MaybeRefOrGetter } from 'vue'

export type BackgroundTaskStatus = 'pending' | 'running' | 'succeeded' | 'processed' | 'failed'

export interface BackgroundTask {
  id: string
  type: string
  status: BackgroundTaskStatus
  refType: string
  refId: string
  refKey: string
  createdBy: string
  error: string | null
  result: Record<string, unknown> | null
  createdAt: string
  finishedAt: string | null
}

const EVENTS_URL = '/api/admin/tasks/events'
const TASKS_URL = '/api/admin/tasks'

// One EventSource per browser session, shared by every component that uses the composable.
let source: EventSource | null = null
let reconnectTimer: ReturnType<typeof setTimeout> | undefined
let reconnectAttempts = 0

const RECONNECT_BASE_MS = 2000
const RECONNECT_MAX_MS = 30_000

function closeSource(): void {
  source?.close()
  source = null
}

export function resetBackgroundTasksConnection(): void {
  closeSource()
  clearTimeout(reconnectTimer)
  reconnectTimer = undefined
  reconnectAttempts = 0
}

/**
 * Admin background tasks: the shared task list plus SSE-driven refreshes. The task table is the
 * source of truth - SSE events are only a nudge to refetch, so a missed event is repaired by the
 * refetch on (re)connect.
 */
export function useBackgroundTasks() {
  const tasks = useState<BackgroundTask[]>('background-tasks', () => [])
  const connected = useState('background-tasks-connected', () => false)

  async function refresh(fetcher: typeof $fetch = $fetch): Promise<void> {
    const result = await fetcher<{ tasks: BackgroundTask[] }>(TASKS_URL)
    tasks.value = result.tasks
  }

  function connect(): void {
    if (!import.meta.client || source || typeof EventSource === 'undefined') return
    const stream = new EventSource(EVENTS_URL)
    source = stream
    stream.onopen = () => {
      reconnectAttempts = 0
      connected.value = true
      void refresh().catch(() => {})
    }
    stream.addEventListener('task.updated', () => {
      void refresh().catch(() => {})
    })
    stream.onerror = () => {
      connected.value = false
      // The browser retries on its own while CONNECTING; a CLOSED stream was refused by the server or a proxy.
      if (stream.readyState === 2) void onStreamClosed()
    }
  }

  // A refused stream is not necessarily an expired session (a proxy answers 502/503 during a deploy):
  // only a confirmed 401 stops; anything else reconnects with backoff and refetches on open.
  async function onStreamClosed(): Promise<void> {
    closeSource()
    try {
      await $fetch(TASKS_URL)
    } catch (err) {
      if ((err as { statusCode?: number })?.statusCode === 401) {
        // Stay on the page so unsaved text survives; saving will explain that the session expired.
        resetBackgroundTasksConnection()
        return
      }
    }
    const delay = Math.min(RECONNECT_MAX_MS, RECONNECT_BASE_MS * 2 ** reconnectAttempts)
    reconnectAttempts++
    clearTimeout(reconnectTimer)
    reconnectTimer = setTimeout(connect, delay)
  }

  connect()

  function taskFor(refId: MaybeRefOrGetter<string>, refKey: MaybeRefOrGetter<string>) {
    return computed<BackgroundTask | null>(
      () => tasks.value.find((t) => t.refId === toValue(refId) && t.refKey === toValue(refKey) && t.status !== 'processed') ?? null,
    )
  }

  async function enqueueTranslation(articleId: string, locale: 'en' | 'pt', opts: { replace?: boolean } = {}): Promise<{ taskId: string }> {
    const result = await $fetch<{ taskId: string }>(`/api/admin/articles/${articleId}/translations/${locale}/suggest`, {
      method: 'POST',
      ...(opts.replace ? { query: { replace: 'true' } } : {}),
    })
    await refresh()
    return result
  }

  async function retry(id: string): Promise<void> {
    await $fetch(`${TASKS_URL}/${id}/retry`, { method: 'POST' })
    await refresh()
  }

  return { tasks, connected, refresh, taskFor, enqueueTranslation, retry }
}
