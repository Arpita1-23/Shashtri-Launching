import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  // Auth check
  const token = req.cookies.get('admin_token')?.value
  if (token !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  }

  const { version, size, url } = await req.json()

  if (!version || !url) {
    return NextResponse.json({ success: false, message: 'Version and URL are required' }, { status: 400 })
  }

  const info = {
    available: true,
    filename: 'shashtri.apk',
    version,
    size: size || 'Unknown',
    uploadedAt: new Date().toISOString(),
    url,
  }

  // Save to public/downloads/apk-info.json
  const downloadsDir = path.join(process.cwd(), 'public', 'downloads')
  if (!existsSync(downloadsDir)) {
    await mkdir(downloadsDir, { recursive: true })
  }

  const infoPath = path.join(downloadsDir, 'apk-info.json')
  await writeFile(infoPath, JSON.stringify(info, null, 2))

  return NextResponse.json({ success: true, data: info })
}
