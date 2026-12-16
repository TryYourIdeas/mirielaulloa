import type { backgroundTasks, TaskStatus } from '../../db/schema'

export type { TaskStatus }
export type TaskRecord = typeof backgroundTasks.$inferSelect

export interface TaskEvent {
  id: string
  type: string
  status: TaskStatus
}

export type TaskHandler = (task: TaskRecord, ctx: { signal: AbortSignal }) => Promise<Record<string, unknown>>

export interface EnqueueTaskInput {
  type: string
  payload: Record<string, unknown>
  refType: string
  refId: string
  refKey: string
  createdBy: string
}
