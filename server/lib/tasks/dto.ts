import type { TaskRecord } from './types'

/** Public shape of a task: everything except the internal payload and lock fields. */
export function toTaskDto(task: TaskRecord) {
  return {
    id: task.id,
    type: task.type,
    status: task.status,
    refType: task.refType,
    refId: task.refId,
    refKey: task.refKey,
    createdBy: task.createdBy,
    attempts: task.attempts,
    error: task.error,
    result: task.result,
    createdAt: task.createdAt,
    startedAt: task.startedAt,
    finishedAt: task.finishedAt,
    updatedAt: task.updatedAt,
  }
}
