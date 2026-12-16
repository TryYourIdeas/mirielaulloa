import type { TaskHandler } from './types'

export const DEFAULT_TASK_TIMEOUT_MS = 10 * 60_000

interface RegisteredHandler {
  handler: TaskHandler
  timeoutMs: number
}

const handlers = new Map<string, RegisteredHandler>()

export function registerTaskHandler(type: string, handler: TaskHandler, opts: { timeoutMs?: number } = {}): void {
  if (handlers.has(type)) throw new Error(`Task handler for "${type}" is already registered`)
  handlers.set(type, { handler, timeoutMs: opts.timeoutMs ?? DEFAULT_TASK_TIMEOUT_MS })
}

export function getTaskHandler(type: string): RegisteredHandler | undefined {
  return handlers.get(type)
}

export function clearTaskHandlers(): void {
  handlers.clear()
}
