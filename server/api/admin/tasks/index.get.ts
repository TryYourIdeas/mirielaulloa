import { listTasks } from '../../../lib/tasks/store'
import { toTaskDto } from '../../../lib/tasks/dto'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  const { refId } = getQuery(event) as { refId?: string }
  return { tasks: (await listTasks({ refId })).map(toTaskDto) }
})
