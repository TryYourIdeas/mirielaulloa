import type { H3Event } from 'h3'
import { getTask } from '../lib/tasks/store'
import { httpError } from './httpError'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function requireTask(event: H3Event) {
  const id = getRouterParam(event, 'id') ?? ''
  const task = UUID.test(id) ? await getTask(id) : null
  if (!task) throw httpError(404, 'La tarea no existe')
  return task
}
