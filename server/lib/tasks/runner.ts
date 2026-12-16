import { debugLog, errorLog } from '../../utils/log'
import { getTaskHandler } from './registry'
import type { TaskEvent, TaskRecord } from './types'

export interface RunnerStore {
  claimNextPending(): Promise<TaskRecord | null>
  heartbeat(id: string): Promise<void>
  completeTask(id: string, result: Record<string, unknown>): Promise<TaskRecord | null>
  failTask(id: string, error: string): Promise<TaskRecord | null>
  recoverStaleTasks(now: Date): Promise<TaskRecord[]>
}

export interface TaskRunnerDeps {
  store: RunnerStore
  publish: (event: TaskEvent) => void
  concurrency: number
  pollIntervalMs: number
  heartbeatMs?: number
  recoveryIntervalMs?: number
}

export interface TaskRunner {
  start(): void
  stop(): Promise<void>
  kick(): void
  tick(): Promise<void>
}

export function createTaskRunner(deps: TaskRunnerDeps): TaskRunner {
  const { store, publish, concurrency, pollIntervalMs } = deps
  const heartbeatMs = deps.heartbeatMs ?? 30_000
  const recoveryIntervalMs = deps.recoveryIntervalMs ?? 60_000
  const inFlight = new Set<Promise<void>>()
  let pollTimer: ReturnType<typeof setInterval> | undefined
  let recoveryTimer: ReturnType<typeof setInterval> | undefined
  let stopped = false
  let ticking = false

  async function execute(task: TaskRecord): Promise<void> {
    const registered = getTaskHandler(task.type)
    const heartbeat = setInterval(() => {
      store.heartbeat(task.id).catch((error) => errorLog('task heartbeat failed', { id: task.id, error }))
    }, heartbeatMs)
    const abort = new AbortController()
    let timeout: ReturnType<typeof setTimeout> | undefined
    let timeoutMessage: string | null = null
    try {
      if (!registered) throw new Error(`No handler registered for task type "${task.type}"`)
      const timedOut = new Promise<never>((_resolve, reject) => {
        timeout = setTimeout(() => {
          timeoutMessage = `Task timed out after ${registered.timeoutMs} ms`
          abort.abort()
          reject(new Error(timeoutMessage))
        }, registered.timeoutMs)
      })
      const result = await Promise.race([registered.handler(task, { signal: abort.signal }), timedOut])
      if (await store.completeTask(task.id, result)) publish({ id: task.id, type: task.type, status: 'succeeded' })
      debugLog('tasks', 'task succeeded', { id: task.id, type: task.type })
    } catch (error) {
      // A handler that rejects on abort would otherwise mask the timeout as its own abort error.
      const message = timeoutMessage ?? (error instanceof Error ? error.message : String(error))
      errorLog('task failed', { id: task.id, type: task.type, refId: task.refId, refKey: task.refKey, error })
      if (await store.failTask(task.id, message)) publish({ id: task.id, type: task.type, status: 'failed' })
    } finally {
      clearInterval(heartbeat)
      if (timeout) clearTimeout(timeout)
    }
  }

  async function tick(): Promise<void> {
    if (stopped || ticking) return
    ticking = true
    try {
      while (inFlight.size < concurrency) {
        const task = await store.claimNextPending()
        if (!task) break
        publish({ id: task.id, type: task.type, status: 'running' })
        const run = execute(task).finally(() => {
          inFlight.delete(run)
          if (!stopped) kick()
        })
        inFlight.add(run)
      }
    } catch (error) {
      errorLog('task runner tick failed', { error })
    } finally {
      ticking = false
    }
  }

  function kick(): void {
    queueMicrotask(() => void tick())
  }

  async function recover(): Promise<void> {
    try {
      const recovered = await store.recoverStaleTasks(new Date())
      for (const task of recovered) publish({ id: task.id, type: task.type, status: task.status })
      if (recovered.length > 0) {
        debugLog('tasks', 'recovered stale tasks', { count: recovered.length })
        kick()
      }
    } catch (error) {
      errorLog('task recovery failed', { error })
    }
  }

  return {
    start() {
      stopped = false
      void recover()
      pollTimer = setInterval(() => void tick(), pollIntervalMs)
      recoveryTimer = setInterval(() => void recover(), recoveryIntervalMs)
      kick()
    },
    async stop() {
      stopped = true
      if (pollTimer) clearInterval(pollTimer)
      if (recoveryTimer) clearInterval(recoveryTimer)
      await Promise.all([...inFlight])
    },
    kick,
    tick,
  }
}
