import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'

export const runtime = 'nodejs'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function GET() {
  // ── Cloudinary (production + local if env vars set) ───────────────────────
  if (process.env.CLOUDINARY_CLOUD_NAME) {
    try {
      // Get the raw URL of the apk-info.json stored in Cloudinary
      const result = cloudinary.url('shashtri-app/apk-info.json', {
        resource_type: 'raw',
        secure: true,
      })

      const res = await fetch(result, { cache: 'no-store' })
      if (!res.ok) return NextResponse.json({ available: false })

      const info = await res.json()
      return NextResponse.json(info)
    } catch {
      return NextResponse.json({ available: false })
    }
  }

  // ── Local filesystem fallback ─────────────────────────────────────────────
  const { readFile } = await import('fs/promises')
  const { existsSync } = await import('fs')
  const path = await import('path')

  const infoPath = path.join(process.cwd(), 'public', 'downloads', 'apk-info.json')
  if (!existsSync(infoPath)) {
    return NextResponse.json({ available: false })
  }

  const raw = await readFile(infoPath, 'utf-8')
  return NextResponse.json(JSON.parse(raw))
}
