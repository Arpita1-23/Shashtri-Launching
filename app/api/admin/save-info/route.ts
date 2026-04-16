import { NextRequest, NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'

export const runtime = 'nodejs'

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

  const { version, size, url } = await req.json()

  const info = {
    available: true,
    filename: 'shashtri.apk',
    version,
    size,
    uploadedAt: new Date().toISOString(),
    url,
  }

  // Store apk-info.json in Cloudinary
  await new Promise<void>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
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
    stream.end(Buffer.from(JSON.stringify(info, null, 2)))
  })

  return NextResponse.json({ success: true, data: info })
}
