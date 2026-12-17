import { randomUUID } from 'node:crypto'
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import type { H3Event } from 'h3'
import { httpError } from './httpError'

const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
}
const MAX_BYTES = 5 * 1024 * 1024

export async function uploadImageFromMultipart(event: H3Event): Promise<{ url: string }> {
  const file = (await readMultipartFormData(event))?.find((part) => part.name === 'file')
  if (!file) throw httpError(422, 'No se recibió ninguna imagen')

  const extension = EXTENSIONS[file.type ?? '']
  if (!extension) throw httpError(422, 'Solo se admiten imágenes JPEG, PNG, WebP o GIF')
  if (file.data.byteLength > MAX_BYTES) throw httpError(413, 'La imagen supera los 5 MB')

  const { AWS_S3_BUCKET: bucket, AWS_S3_BASE_URL: baseUrl, AWS_S3_BUCKET_DIR: dir = '', AWS_REGION: region } = process.env
  if (!bucket || !baseUrl) throw httpError(500, 'La subida de imágenes no está configurada')

  const folder = dir.replace(/^\/+|\/+$/g, '')
  const key = `${folder ? `${folder}/` : ''}${randomUUID()}.${extension}`
  // Without explicit keys the SDK falls back to the server's own credentials (for example an IAM role).
  const { AWS_ACCESS_KEY_ID: accessKeyId, AWS_SECRET_ACCESS_KEY: secretAccessKey } = process.env
  const client = new S3Client({
    region,
    ...(accessKeyId && secretAccessKey ? { credentials: { accessKeyId, secretAccessKey } } : {}),
  })
  await client.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: file.data, ContentType: file.type }))

  return { url: `${baseUrl.replace(/\/+$/, '')}/${key}` }
}
