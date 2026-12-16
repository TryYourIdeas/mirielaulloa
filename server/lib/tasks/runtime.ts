import { debugLog } from '../../utils/log'
import { publishTaskEvent, startTaskEventBridge, stopTaskEventBridge } from './events'
import { articleTranslateHandler, ARTICLE_TRANSLATE_TASK } from './handlers/article-translate'
import { registerTaskHandler } from './registry'
import { createTaskRunner, type TaskRunner } from './runner'
import * as store from './store'

const DEFAULT_CONCURRENCY = 2
const DEFAULT_POLL_INTERVAL_MS = 5000
const TRANSLATION_TIMEOUT_MS = 10 * 60_000

let runner: TaskRunner | null = null
let starting: Promise<TaskRunner | null> | null = null
let handlersRegistered = false

function positiveIntFromEnv(name: string, fallback: number): number {
  const value = Number(process.env[name])
  return Number.isInteger(value) && value > 0 ? value : fallback
}

export function getTaskRunner(): TaskRunner | null {
  return runner
}

/**
 * Starts the event bridge and the runner once per process, after the migrations have run.
 * With TASKS_RUNNER_ENABLED=false only the bridge starts: tasks are queued and listed but not executed.
 */
export function startTaskRuntime(): Promise<TaskRunner | null> {
  starting ??= (async () => {
    if (!handlersRegistered) {
      registerTaskHandler(ARTICLE_TRANSLATE_TASK, articleTranslateHandler, { timeoutMs: TRANSLATION_TIMEOUT_MS })
      handlersRegistered = true
    }
    await startTaskEventBridge()
    if (process.env['TASKS_RUNNER_ENABLED'] === 'false') return null
    const created = createTaskRunner({
      store,
      publish: publishTaskEvent,
      concurrency: positiveIntFromEnv('TASKS_CONCURRENCY', DEFAULT_CONCURRENCY),
      pollIntervalMs: positiveIntFromEnv('TASKS_POLL_INTERVAL_MS', DEFAULT_POLL_INTERVAL_MS),
    })
    created.start()
    runner = created
    debugLog('tasks', 'task runtime started')
    return created
  })().catch((error) => {
    starting = null
    throw error
  })
  return starting
}

export async function stopTaskRuntime(): Promise<void> {
  const current = runner
  runner = null
  starting = null
  await current?.stop()
  await stopTaskEventBridge()
}
