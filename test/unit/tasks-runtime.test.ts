import { describe, it, expect, vi, beforeEach } from 'vitest'

import { startTaskRuntime, stopTaskRuntime, getTaskRunner } from '../../server/lib/tasks/runtime'

const { start, stop, createTaskRunner, register, startBridge } = vi.hoisted(() => {
  const start = vi.fn()
  const stop = vi.fn(async () => {})
  return { start, stop, createTaskRunner: vi.fn(() => ({ start, stop, kick: vi.fn(), tick: vi.fn() })), register: vi.fn(), startBridge: vi.fn(async () => {}) }
})

vi.mock('../../server/lib/tasks/runner', () => ({ createTaskRunner }))
vi.mock('../../server/lib/tasks/registry', () => ({ registerTaskHandler: register }))
vi.mock('../../server/lib/tasks/events', () => ({ publishTaskEvent: vi.fn(), startTaskEventBridge: startBridge, stopTaskEventBridge: vi.fn(async () => {}) }))
vi.mock('../../server/lib/tasks/store', () => ({}))
vi.mock('../../server/lib/tasks/handlers/article-translate', () => ({ articleTranslateHandler: vi.fn(), ARTICLE_TRANSLATE_TASK: 'article.translate' }))

describe('task runtime', () => {
  beforeEach(async () => {
    await stopTaskRuntime()
    vi.clearAllMocks()
    delete process.env['TASKS_CONCURRENCY']
    delete process.env['TASKS_POLL_INTERVAL_MS']
    delete process.env['TASKS_RUNNER_ENABLED']
  })

  it('starts one runner and registers the translation handler once, however often it is called', async () => {
    const [a, b] = await Promise.all([startTaskRuntime(), startTaskRuntime()])
    expect(a).toBe(b)
    expect(createTaskRunner).toHaveBeenCalledTimes(1)
    expect(register).toHaveBeenCalledWith('article.translate', expect.any(Function), { timeoutMs: 600_000 })
    expect(start).toHaveBeenCalledTimes(1)
    expect(getTaskRunner()).toBe(a)
  })

  it('uses 2 / 5000 ms defaults and honours the env overrides', async () => {
    await startTaskRuntime()
    expect(createTaskRunner).toHaveBeenLastCalledWith(expect.objectContaining({ concurrency: 2, pollIntervalMs: 5000 }))
    await stopTaskRuntime()
    process.env['TASKS_CONCURRENCY'] = '4'
    process.env['TASKS_POLL_INTERVAL_MS'] = '1000'
    await startTaskRuntime()
    expect(createTaskRunner).toHaveBeenLastCalledWith(expect.objectContaining({ concurrency: 4, pollIntervalMs: 1000 }))
  })

  it('falls back to defaults for invalid env values', async () => {
    process.env['TASKS_CONCURRENCY'] = 'abc'
    process.env['TASKS_POLL_INTERVAL_MS'] = '-5'
    await startTaskRuntime()
    expect(createTaskRunner).toHaveBeenLastCalledWith(expect.objectContaining({ concurrency: 2, pollIntervalMs: 5000 }))
  })

  it('does not start a runner when TASKS_RUNNER_ENABLED is false', async () => {
    process.env['TASKS_RUNNER_ENABLED'] = 'false'
    const result = await startTaskRuntime()
    expect(result).toBeNull()
    expect(createTaskRunner).not.toHaveBeenCalled()
    expect(getTaskRunner()).toBeNull()
  })

  it('stops the runner and clears the singleton', async () => {
    await startTaskRuntime()
    await stopTaskRuntime()
    expect(stop).toHaveBeenCalled()
    expect(getTaskRunner()).toBeNull()
  })
})
