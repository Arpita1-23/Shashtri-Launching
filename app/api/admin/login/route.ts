import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { username, password } = await req.json()

  if (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const res = NextResponse.json({ success: true })
    res.cookies.set('admin_token', process.env.ADMIN_SECRET!, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',   // 'lax' works better across redirects than 'strict'
      maxAge: 60 * 60 * 8, // 8 hours
      path: '/',
    })
    return res
  }

  return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 })
}
