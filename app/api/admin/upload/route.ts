import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'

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

  // Max 200MB
  if (file.size > 200 * 1024 * 1024) {
    return NextResponse.json({ success: false, message: 'File too large (max 200MB)' }, { status: 400 })
  }

  const downloadsDir = path.join(process.cwd(), 'public', 'downloads')
  if (!existsSync(downloadsDir)) {
    await mkdir(downloadsDir, { recursive: true })
  }

  // Always save as shashtri.apk so the download link never changes
  const filePath = path.join(downloadsDir, 'shashtri.apk')
  const bytes = await file.arrayBuffer()
  await writeFile(filePath, Buffer.from(bytes))

  // Format file size
  const sizeInMB = (file.size / (1024 * 1024)).toFixed(1)
  const sizeLabel = `${sizeInMB} MB`

  // Update apk-info.json
  const infoPath = path.join(downloadsDir, 'apk-info.json')
  const info = {
    available: true,
    filename: 'shashtri.apk',
    version,
    size: sizeLabel,
    uploadedAt: new Date().toISOString(),
  }
  await writeFile(infoPath, JSON.stringify(info, null, 2))

  return NextResponse.json({ success: true, data: info })
}
