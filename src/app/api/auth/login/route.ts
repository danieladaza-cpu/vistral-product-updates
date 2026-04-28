import { NextRequest, NextResponse } from 'next/server'
import { createSessionCookie } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const { password } = (await request.json()) as { password?: string }

    if (!password || password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'invalid_password' }, { status: 401 })
    }

    const response = NextResponse.json({ ok: true })
    const cookie = createSessionCookie()

    response.cookies.set('admin_session', cookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 })
  }
}
