import { uploadImageFromMultipart } from '../../../utils/s3ImageUpload'

export default defineEventHandler(async (event) => {
  await requireAdminSession(event)
  return uploadImageFromMultipart(event)
})
