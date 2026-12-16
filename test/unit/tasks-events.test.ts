import { describe, it, expect, vi } from 'vitest'
import { publishTaskEvent, subscribeTaskEvents, handleBridgePayload, setTaskEventNotifier, TASK_EVENT_ORIGIN } from '../../server/lib/tasks/events'

const event = { id: 't1', type: 'article.translate', status: 'succeeded' as const }

describe('task event bus', () => {
  it('delivers published events to subscribers', () => {
    const listener = vi.fn()
    const off = subscribeTaskEvents(listener)
    publishTaskEvent(event)
    expect(listener).toHaveBeenCalledWith(event)
    off()
  })

  it('stops delivering after unsubscribe', () => {
    const listener = vi.fn()
    subscribeTaskEvents(listener)()
    publishTaskEvent(event)
    expect(listener).not.toHaveBeenCalled()
  })

  it('forwards published events to the database notifier with this process origin', () => {
    const notifier = vi.fn()
    setTaskEventNotifier(notifier)
    publishTaskEvent(event)
    expect(JSON.parse(notifier.mock.calls[0]![0])).toEqual({ origin: TASK_EVENT_ORIGIN, event })
    setTaskEventNotifier(null)
  })

  it('delivers a bridge payload from another process', () => {
    const listener = vi.fn()
    const off = subscribeTaskEvents(listener)
    handleBridgePayload(JSON.stringify({ origin: 'other', event }))
    expect(listener).toHaveBeenCalledWith(event)
    off()
  })

  it('does not deliver a bridge payload that originated in this process twice', () => {
    const listener = vi.fn()
    const off = subscribeTaskEvents(listener)
    handleBridgePayload(JSON.stringify({ origin: TASK_EVENT_ORIGIN, event }))
    expect(listener).not.toHaveBeenCalled()
    off()
  })

  it('ignores malformed bridge payloads', () => {
    expect(() => handleBridgePayload('not json')).not.toThrow()
  })
})
