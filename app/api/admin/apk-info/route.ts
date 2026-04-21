import { NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'

export const runtime = 'nodejs'

export async function GET() {
  const infoPath = path.join(process.cwd(), 'public', 'downloads', 'apk-info.json')

  if (!existsSync(infoPath)) {
    return NextResponse.json({ available: false })
  }

  try {
    const raw = await readFile(infoPath, 'utf-8')
    return NextResponse.json(JSON.parse(raw))
  } catch {
    return NextResponse.json({ available: false })
  }
}
