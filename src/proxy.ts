import { NextRequest, NextResponse } from 'next/server'
import { isValidLang, defaultLang } from '@/lib/i18n'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  const segments = pathname.split('/')
  const firstSegment = segments[1]

  if (!isValidLang(firstSegment)) {
    const redirectUrl = new URL(`/${defaultLang}${pathname}`, request.url)
    return NextResponse.redirect(redirectUrl)
  }

  const isAdminRoute = /^\/[a-z]{2}\/admin(\/|$)/.test(pathname)
  const isLoginRoute = /^\/[a-z]{2}\/admin\/login(\/|$)/.test(pathname)

  if (isAdminRoute && !isLoginRoute) {
    const session = request.cookies.get('admin_session')?.value
    if (!session) {
      const lang = firstSegment
      return NextResponse.redirect(new URL(`/${lang}/admin/login`, request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
