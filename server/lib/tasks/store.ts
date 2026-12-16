import { and, desc, eq, inArray, lt, sql } from 'drizzle-orm'
import { db } from '../../db/client'
import { backgroundTasks, ACTIVE_TASK_STATUSES } from '../../db/schema'
import { debugLog } from '../../utils/log'
import type { EnqueueTaskInput, TaskRecord } from './types'


export const MAX_TASK_ATTEMPTS = 3
export const STALE_TASK_MS = 2 * 60_000

export class ActiveTaskError extends Error {
  override name = 'ActiveTaskError'
  constructor(public readonly existing: TaskRecord) {
    super(`An active task (${existing.status}) already exists for this item`)
  }
}

export class TaskStateError extends Error {
  override name = 'TaskStateError'
}

const slotWhere = (ref: { type: string, refType: string, refId: string, refKey: string }) =>
  and(
    eq(backgroundTasks.type, ref.type),
    eq(backgroundTasks.refType, ref.refType),
    eq(backgroundTasks.refId, ref.refId),
    eq(backgroundTasks.refKey, ref.refKey),
  )

async function findActive(ref: { type: string, refType: string, refId: string, refKey: string }): Promise<TaskRecord | undefined> {
  const [row] = await db
    .select()
    .from(backgroundTasks)
    .where(and(slotWhere(ref), inArray(backgroundTasks.status, [...ACTIVE_TASK_STATUSES])))
    .limit(1)
  return row
}

function isUniqueViolation(error: unknown): boolean {
  const e = error as { code?: string, cause?: { code?: string } }
  return e?.code === '23505' || e?.cause?.code === '23505'
}

export async function enqueueTask(input: EnqueueTaskInput): Promise<TaskRecord> {
  await db.delete(backgroundTasks).where(and(slotWhere(input), eq(backgroundTasks.status, 'failed')))
  try {
    const [row] = await db.insert(backgroundTasks).values(input).returning()
    debugLog('tasks', 'enqueued', { id: row!.id, type: row!.type, refId: row!.refId, refKey: row!.refKey })
    return row!
  } catch (error) {
    if (!isUniqueViolation(error)) throw error
    const existing = await findActive(input)
    if (existing) throw new ActiveTaskError(existing)
    throw error
  }
}

export interface TaskFilter {
  refType?: string
  refId?: string
  refKey?: string
}

export async function listTasks(filter: TaskFilter = {}): Promise<TaskRecord[]> {
  const conditions = [sql`${backgroundTasks.status} <> 'processed'`]
  if (filter.refType) conditions.push(eq(backgroundTasks.refType, filter.refType))
  if (filter.refId) conditions.push(eq(backgroundTasks.refId, filter.refId))
  if (filter.refKey) conditions.push(eq(backgroundTasks.refKey, filter.refKey))
  return db.select().from(backgroundTasks).where(and(...conditions)).orderBy(desc(backgroundTasks.createdAt))
}

export async function getTask(id: string): Promise<TaskRecord | null> {
  const [row] = await db.select().from(backgroundTasks).where(eq(backgroundTasks.id, id)).limit(1)
  return row ?? null
}

export async function claimNextPending(): Promise<TaskRecord | null> {
  const rows = await db.execute<Record<string, unknown>>(sql`
    update background_tasks set
      status = 'running', started_at = now(), locked_at = now(), updated_at = now(), attempts = attempts + 1
    where id = (
      select id from background_tasks where status = 'pending'
      order by created_at for update skip locked limit 1
    )
    returning id`)
  const id = (rows[0] as { id?: string } | undefined)?.id
  return id ? getTask(id) : null
}

export async function heartbeat(id: string): Promise<void> {
  await db.update(backgroundTasks).set({ lockedAt: new Date() }).where(and(eq(backgroundTasks.id, id), eq(backgroundTasks.status, 'running')))
}

export async function completeTask(id: string, result: Record<string, unknown>): Promise<TaskRecord | null> {
  const [row] = await db
    .update(backgroundTasks)
    .set({ status: 'succeeded', result, error: null, finishedAt: new Date(), lockedAt: null, updatedAt: new Date() })
    .where(and(eq(backgroundTasks.id, id), eq(backgroundTasks.status, 'running')))
    .returning()
  return row ?? null
}

export async function failTask(id: string, error: string): Promise<TaskRecord | null> {
  const [row] = await db
    .update(backgroundTasks)
    .set({ status: 'failed', error, finishedAt: new Date(), lockedAt: null, updatedAt: new Date() })
    .where(and(eq(backgroundTasks.id, id), inArray(backgroundTasks.status, ['pending', 'running'])))
    .returning()
  return row ?? null
}

export async function retryTask(id: string): Promise<TaskRecord> {
  const task = await getTask(id)
  if (!task) throw new TaskStateError('Task not found')
  if (task.status !== 'failed') throw new TaskStateError('Only failed tasks can be retried')
  const existing = await findActive(task)
  if (existing) throw new ActiveTaskError(existing)
  try {
    const [row] = await db
      .update(backgroundTasks)
      .set({ status: 'pending', error: null, result: null, startedAt: null, finishedAt: null, lockedAt: null, updatedAt: new Date() })
      .where(and(eq(backgroundTasks.id, id), eq(backgroundTasks.status, 'failed')))
      .returning()
    if (!row) throw new TaskStateError('Only failed tasks can be retried')
    return row
  } catch (error) {
    if (!isUniqueViolation(error)) throw error
    throw new ActiveTaskError((await findActive(task))!)
  }
}

export async function dismissTask(id: string): Promise<void> {
  const rows = await db
    .delete(backgroundTasks)
    .where(and(eq(backgroundTasks.id, id), inArray(backgroundTasks.status, ['failed', 'succeeded'])))
    .returning({ id: backgroundTasks.id })
  if (rows.length === 0) throw new TaskStateError('Only failed or succeeded tasks can be dismissed')
}

export async function markProcessed(refType: string, refId: string, refKey: string): Promise<TaskRecord[]> {
  const rows = await db
    .update(backgroundTasks)
    .set({ status: 'processed', updatedAt: new Date() })
    .where(and(
      eq(backgroundTasks.refType, refType),
      eq(backgroundTasks.refId, refId),
      eq(backgroundTasks.refKey, refKey),
      eq(backgroundTasks.status, 'succeeded'),
    ))
    .returning()
  return rows
}

export async function recoverStaleTasks(now: Date): Promise<TaskRecord[]> {
  const cutoff = new Date(now.getTime() - STALE_TASK_MS)
  const stale = and(eq(backgroundTasks.status, 'running'), lt(backgroundTasks.lockedAt, cutoff))
  const requeued = await db
    .update(backgroundTasks)
    .set({ status: 'pending', lockedAt: null, updatedAt: now })
    .where(and(stale, lt(backgroundTasks.attempts, MAX_TASK_ATTEMPTS)))
    .returning()
  const failed = await db
    .update(backgroundTasks)
    .set({ status: 'failed', error: 'Task was interrupted (server restarted or stopped responding) too many times', lockedAt: null, finishedAt: now, updatedAt: now })
    .where(stale)
    .returning()
  return [...requeued, ...failed]
}

/** True while a pending or running task holds the slot (the locale editor is locked). */
export async function hasActiveRunningTask(refType: string, refId: string, refKey: string): Promise<boolean> {
  const [row] = await db
    .select({ id: backgroundTasks.id })
    .from(backgroundTasks)
    .where(and(
      eq(backgroundTasks.refType, refType),
      eq(backgroundTasks.refId, refId),
      eq(backgroundTasks.refKey, refKey),
      inArray(backgroundTasks.status, ['pending', 'running']),
    ))
    .limit(1)
  return Boolean(row)
}

/** Deletes a finished draft awaiting review; null (not an error) if it is already gone or not succeeded any more. */
export async function dismissSucceededTask(id: string): Promise<TaskRecord | null> {
  const [row] = await db
    .delete(backgroundTasks)
    .where(and(eq(backgroundTasks.id, id), eq(backgroundTasks.status, 'succeeded')))
    .returning()
  return row ?? null
}

/** Removes every task that references the given item (e.g. when the article is deleted). */
export async function deleteTasksForRef(refType: string, refId: string): Promise<TaskRecord[]> {
  return db.delete(backgroundTasks).where(and(eq(backgroundTasks.refType, refType), eq(backgroundTasks.refId, refId))).returning()
}
