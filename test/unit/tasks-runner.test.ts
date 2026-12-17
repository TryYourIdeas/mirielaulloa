import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createTaskRunner } from '../../server/lib/tasks/runner'
import { registerTaskHandler, clearTaskHandlers } from '../../server/lib/tasks/registry'
import type { TaskRecord } from '../../server/lib/tasks/types'

const task = (id: string, type = 'demo'): TaskRecord => ({
  id, type, status: 'running', payload: {}, result: null, error: null, refType: 'r', refId: id, refKey: 'k',
  createdBy: 'a', attempts: 1, lockedAt: new Date(), createdAt: new Date(), startedAt: new Date(), finishedAt: null, updatedAt: new Date(),
})

function makeStore(queue: TaskRecord[]) {
  return {
    claimNextPending: vi.fn(async () => queue.shift() ?? null),
    heartbeat: vi.fn(async () => {}),
    completeTask: vi.fn(async (id: string) => task(id)),
    failTask: vi.fn(async (id: string) => task(id)),
    recoverStaleTasks: vi.fn(async () => [] as TaskRecord[]),
  }
}

describe('task runner', () => {
  beforeEach(() => {
    clearTaskHandlers()
    vi.useFakeTimers()
  })
  afterEach(() => vi.useRealTimers())

  const build = (store: ReturnType<typeof makeStore>, publish = vi.fn(), concurrency = 2) =>
    createTaskRunner({ store, publish, concurrency, pollIntervalMs: 1000, heartbeatMs: 100 })

  it('runs a claimed task and stores the result', async () => {
    registerTaskHandler('demo', async () => ({ ok: true }))
    const store = makeStore([task('t1')])
    const publish = vi.fn()
    const runner = build(store, publish)
    await runner.tick()
    await runner.stop()
    expect(store.completeTask).toHaveBeenCalledWith('t1', { ok: true })
    expect(publish).toHaveBeenCalledWith({ id: 't1', type: 'demo', status: 'succeeded' })
  })

  it('fails the task with the handler error message', async () => {
    registerTaskHandler('demo', async () => { throw new Error('model exploded') })
    const store = makeStore([task('t1')])
    const publish = vi.fn()
    const runner = build(store, publish)
    await runner.tick()
    await runner.stop()
    expect(store.failTask).toHaveBeenCalledWith('t1', 'model exploded')
    expect(publish).toHaveBeenCalledWith({ id: 't1', type: 'demo', status: 'failed' })
  })

  it('fails a task whose type has no handler', async () => {
    const store = makeStore([task('t1', 'mystery')])
    const runner = build(store)
    await runner.tick()
    await runner.stop()
    expect(store.failTask).toHaveBeenCalledWith('t1', expect.stringMatching(/No handler registered for task type "mystery"/))
  })

  it('aborts and fails a handler that exceeds its timeout', async () => {
    let aborted = false
    registerTaskHandler('demo', (_t, { signal }) => new Promise((_res, rej) => {
      signal.addEventListener('abort', () => { aborted = true; rej(new Error('aborted')) })
    }), { timeoutMs: 500 })
    const store = makeStore([task('t1')])
    const runner = build(store)
    await runner.tick()
    await vi.advanceTimersByTimeAsync(600)
    await runner.stop()
    expect(aborted).toBe(true)
    expect(store.failTask).toHaveBeenCalledWith('t1', expect.stringMatching(/timed out/))
  })

  it('never runs more handlers at once than the concurrency cap', async () => {
    let active = 0
    let peak = 0
    registerTaskHandler('demo', async () => {
      active++
      peak = Math.max(peak, active)
      await new Promise((r) => setTimeout(r, 50))
      active--
      return {}
    })
    const store = makeStore([task('a'), task('b'), task('c'), task('d')])
    const runner = build(store, vi.fn(), 2)
    await runner.tick()
    expect(peak).toBe(2)
    await vi.advanceTimersByTimeAsync(60)
    await runner.tick()
    await vi.advanceTimersByTimeAsync(60)
    await runner.stop()
    expect(peak).toBe(2)
    expect(store.completeTask).toHaveBeenCalledTimes(4)
  })

  it('sends heartbeats while a handler runs', async () => {
    registerTaskHandler('demo', () => new Promise((r) => setTimeout(() => r({}), 350)))
    const store = makeStore([task('t1')])
    const runner = build(store)
    await runner.tick()
    await vi.advanceTimersByTimeAsync(400)
    await runner.stop()
    expect(store.heartbeat.mock.calls.length).toBeGreaterThanOrEqual(3)
    expect(store.heartbeat).toHaveBeenCalledWith('t1')
  })

  it('recovers stale tasks on start and publishes an event for each', async () => {
    const store = makeStore([])
    store.recoverStaleTasks.mockResolvedValueOnce([{ ...task('s1'), status: 'pending' }])
    const publish = vi.fn()
    const runner = build(store, publish)
    runner.start()
    await vi.advanceTimersByTimeAsync(10)
    await runner.stop()
    expect(store.recoverStaleTasks).toHaveBeenCalled()
    expect(publish).toHaveBeenCalledWith({ id: 's1', type: 'demo', status: 'pending' })
  })

  it('polls for pending tasks on the interval', async () => {
    registerTaskHandler('demo', async () => ({}))
    const store = makeStore([])
    const runner = build(store)
    runner.start()
    await vi.advanceTimersByTimeAsync(2100)
    await runner.stop()
    expect(store.claimNextPending.mock.calls.length).toBeGreaterThanOrEqual(2)
  })

  it('waits for in-flight handlers on stop', async () => {
    let done = false
    registerTaskHandler('demo', async () => { await new Promise((r) => setTimeout(r, 200)); done = true; return {} })
    const store = makeStore([task('t1')])
    const runner = build(store)
    await runner.tick()
    const stopping = runner.stop()
    await vi.advanceTimersByTimeAsync(250)
    await stopping
    expect(done).toBe(true)
    expect(store.completeTask).toHaveBeenCalled()
  })
})
