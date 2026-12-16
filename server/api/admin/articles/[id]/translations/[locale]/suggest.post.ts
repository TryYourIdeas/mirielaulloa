import { ActiveTaskError, dismissSucceededTask, enqueueTask } from '../../../../../../lib/tasks/store'
import { publishTaskEvent } from '../../../../../../lib/tasks/events'
import { getTaskRunner } from '../../../../../../lib/tasks/runtime'
import { ARTICLE_TRANSLATE_TASK } from '../../../../../../lib/tasks/handlers/article-translate'
import { requireArticle } from '../../../../../../utils/articleRequest'
import { requireLocale } from '../../../../../../utils/translationRequest'
import { httpError } from '../../../../../../utils/httpError'

export default defineEventHandler(async (event) => {
  const { email } = await requireAdminSession(event)
  const locale = requireLocale(event)
  const { id } = await requireArticle(event)
  const replace = getQuery(event).replace === 'true'
  const input = {
    type: ARTICLE_TRANSLATE_TASK,
    payload: { articleId: id, locale },
    refType: 'article',
    refId: id,
    refKey: locale,
    createdBy: email,
  }

  try {
    let task
    try {
      task = await enqueueTask(input)
    } catch (error) {
      // A finished draft awaiting review is only replaced once the admin has confirmed.
      if (!(error instanceof ActiveTaskError) || !replace || error.existing.status !== 'succeeded') throw error
      const dismissed = await dismissSucceededTask(error.existing.id)
      if (dismissed) publishTaskEvent({ id: dismissed.id, type: dismissed.type, status: 'processed' })
      task = await enqueueTask(input)
    }
    publishTaskEvent({ id: task.id, type: task.type, status: task.status })
    getTaskRunner()?.kick()
    setResponseStatus(event, 202)
    return { taskId: task.id }
  } catch (error) {
    if (!(error instanceof ActiveTaskError)) throw error
    const { status } = error.existing
    throw httpError(409, status === 'succeeded' ? 'Ya hay un borrador esperando revisión' : 'Ya se está generando un borrador', { status })
  }
})
