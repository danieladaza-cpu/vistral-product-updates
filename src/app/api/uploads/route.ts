import { NextRequest, NextResponse } from 'next/server'
import { put, del } from '@vercel/blob'
import { verifySessionCookie } from '@/lib/auth'

function isAuthenticated(request: NextRequest): boolean {
  const cookie = request.cookies.get('admin_session')?.value
  if (!cookie) return false
  return verifySessionCookie(cookie)
}

export async function POST(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const filename = searchParams.get('filename')

    if (!filename) {
      return NextResponse.json({ error: 'no_filename' }, { status: 400 })
    }

    if (!request.body) {
      return NextResponse.json({ error: 'no_body' }, { status: 400 })
    }

    const blob = await put(`attachments/${Date.now()}-${filename}`, request.body!, {
      access: 'public',
    })

    return NextResponse.json({ url: blob.url })
  } catch (err) {
    return NextResponse.json(
      { error: 'upload_failed', details: String(err) },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  try {
    const { url } = (await request.json()) as { url?: string }

    if (!url) {
      return NextResponse.json({ error: 'no_url' }, { status: 400 })
    }

    await del(url)
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      { error: 'delete_failed', details: String(err) },
      { status: 500 }
    )
  }
}
