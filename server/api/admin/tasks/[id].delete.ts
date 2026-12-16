import { dismissTask, TaskStateError } from '../../../lib/tasks/store'
import { publishTaskEvent } from '../../../lib/tasks/events'
import { requireTask } from '../../../utils/taskRequest'
import { httpError } from '../../../utils/httpError'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const task = await requireTask(event)
  try {
    await dismissTask(task.id)
  } catch (error) {
    if (error instanceof TaskStateError) throw httpError(409, 'La tarea todavía no ha terminado')
    throw error
  }
  publishTaskEvent({ id: task.id, type: task.type, status: 'processed' })
  return { success: true }
})
