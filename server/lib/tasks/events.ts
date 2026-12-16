import { randomUUID } from 'node:crypto'
import postgres from 'postgres'
import { debugLog, errorLog } from '../../utils/log'
import type { TaskEvent } from './types'

const CHANNEL = 'task_updated'

// Identifies this process on the Postgres channel so the LISTEN side can skip its own events.
export const TASK_EVENT_ORIGIN = randomUUID()

type Listener = (event: TaskEvent) => void
const listeners = new Set<Listener>()
let notifier: ((payload: string) => void) | null = null

export function subscribeTaskEvents(listener: Listener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function emitLocal(event: TaskEvent): void {
  for (const listener of listeners) {
    try {
      listener(event)
    } catch (error) {
      errorLog('task event listener threw', { error })
    }
  }
}

export function setTaskEventNotifier(fn: ((payload: string) => void) | null): void {
  notifier = fn
}

export function publishTaskEvent(event: TaskEvent): void {
  debugLog('tasks', 'publish event', { ...event })
  emitLocal(event)
  notifier?.(JSON.stringify({ origin: TASK_EVENT_ORIGIN, event }))
}

export function handleBridgePayload(payload: string): void {
  try {
    const parsed = JSON.parse(payload) as { origin?: string, event?: TaskEvent }
    if (!parsed.event || parsed.origin === TASK_EVENT_ORIGIN) return
    emitLocal(parsed.event)
  } catch (error) {
    errorLog('task event bridge: malformed payload', { payload, error })
  }
}

let bridgeSql: ReturnType<typeof postgres> | null = null

/** Bridges events across instances via Postgres LISTEN/NOTIFY. Safe to call once at boot. */
export async function startTaskEventBridge(): Promise<void> {
  if (bridgeSql) return
  const sql = postgres(process.env.DATABASE_URL || '', { max: 2 })
  bridgeSql = sql
  await sql.listen(CHANNEL, handleBridgePayload)
  setTaskEventNotifier((payload) => {
    sql.notify(CHANNEL, payload).catch((error) => errorLog('task event notify failed', { error }))
  })
  debugLog('tasks', 'event bridge listening', { channel: CHANNEL })
}

export async function stopTaskEventBridge(): Promise<void> {
  setTaskEventNotifier(null)
  const sql = bridgeSql
  bridgeSql = null
  await sql?.end({ timeout: 5 })
}
