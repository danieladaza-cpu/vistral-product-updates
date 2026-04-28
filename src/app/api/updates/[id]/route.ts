import { NextRequest, NextResponse } from 'next/server'
import { verifySessionCookie } from '@/lib/auth'
import { getUpdateById } from '@/lib/api'

function getGitHubConfig() {
  const token = process.env.GITHUB_TOKEN
  const repo = process.env.GITHUB_REPO
  if (!token || !repo) throw new Error('GITHUB_TOKEN and GITHUB_REPO env vars are required')
  return { token, repo }
}

function isAuthenticated(request: NextRequest): boolean {
  const cookie = request.cookies.get('admin_session')?.value
  if (!cookie) return false
  return verifySessionCookie(cookie)
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  const { id } = await params
  const update = getUpdateById(id)

  if (!update) {
    return NextResponse.json({ error: 'not_found' }, { status: 404 })
  }

  return NextResponse.json(update)
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  const { id } = await params

  const existing = getUpdateById(id)
  if (!existing) {
    return NextResponse.json({ error: 'not_found' }, { status: 404 })
  }

  const body = await request.json()
  const { token, repo } = getGitHubConfig()
  const filePath = `src/data/updates/${id}.json`

  try {
    const shaRes = await fetch(
      `https://api.github.com/repos/${repo}/contents/${filePath}`,
      { headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github.v3+json' } }
    )

    if (!shaRes.ok) {
      return NextResponse.json({ error: 'github_file_not_found' }, { status: 404 })
    }

    const { sha } = (await shaRes.json()) as { sha: string }

    const content = Buffer.from(JSON.stringify(body, null, 2) + '\n').toString('base64')

    const updateRes = await fetch(
      `https://api.github.com/repos/${repo}/contents/${filePath}`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `update: edit article ${id} via admin panel`,
          content,
          sha,
        }),
      }
    )

    if (!updateRes.ok) {
      const err = await updateRes.text()
      return NextResponse.json({ error: 'github_update_failed', details: err }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      { error: 'github_error', details: String(err) },
      { status: 500 }
    )
  }
}
