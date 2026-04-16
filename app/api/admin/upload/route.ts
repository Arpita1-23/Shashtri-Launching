import { NextRequest, NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'

export const runtime = 'nodejs'
export const maxDuration = 60

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function POST(req: NextRequest) {
  // Auth check
  const token = req.cookies.get('admin_token')?.value
  if (token !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  }

  const formData = await req.formData()
  const file = formData.get('apk') as File
  const version = (formData.get('version') as string) || '1.0.0'

  if (!file) {
    return NextResponse.json({ success: false, message: 'No file provided' }, { status: 400 })
  }

  if (!file.name.endsWith('.apk')) {
    return NextResponse.json({ success: false, message: 'Only .apk files are allowed' }, { status: 400 })
  }

  const sizeInMB = (file.size / (1024 * 1024)).toFixed(1)
  const sizeLabel = `${sizeInMB} MB`

  // Convert file to buffer
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  // Upload to Cloudinary as raw file (not image)
  const uploadResult = await new Promise<{ secure_url: string }>((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        resource_type: 'raw',
        public_id: 'shashtri-app/shashtri',  // fixed ID so it always overwrites
        format: 'apk',
        overwrite: true,
        invalidate: true,
      },
      (error, result) => {
        if (error || !result) return reject(error)
        resolve(result as { secure_url: string })
      }
    )
    uploadStream.end(buffer)
  })

  const info = {
    available: true,
    filename: 'shashtri.apk',
    version,
    size: sizeLabel,
    uploadedAt: new Date().toISOString(),
    url: uploadResult.secure_url,
  }

  // Store apk-info as a JSON file in Cloudinary too
  await new Promise<void>((resolve, reject) => {
    const infoStream = cloudinary.uploader.upload_stream(
      {
        resource_type: 'raw',
        public_id: 'shashtri-app/apk-info',
        format: 'json',
        overwrite: true,
        invalidate: true,
      },
      (error) => {
        if (error) return reject(error)
        resolve()
      }
    )
    infoStream.end(Buffer.from(JSON.stringify(info, null, 2)))
  })

  return NextResponse.json({ success: true, data: info })
}
