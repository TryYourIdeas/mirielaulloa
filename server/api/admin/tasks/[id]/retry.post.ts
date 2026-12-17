import { ActiveTaskError, retryTask, TaskStateError } from '../../../../lib/tasks/store'
import { publishTaskEvent } from '../../../../lib/tasks/events'
import { getTaskRunner } from '../../../../lib/tasks/runtime'
import { toTaskDto } from '../../../../lib/tasks/dto'
import { requireTask } from '../../../../utils/taskRequest'
import { httpError } from '../../../../utils/httpError'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const { id } = await requireTask(event)
  try {
    const task = await retryTask(id)
    publishTaskEvent({ id: task.id, type: task.type, status: task.status })
    getTaskRunner()?.kick()
    return { task: toTaskDto(task) }
  } catch (error) {
    if (error instanceof ActiveTaskError || error instanceof TaskStateError) {
      throw httpError(409, 'Esta tarea no se puede reintentar')
    }
    throw error
  }
})
