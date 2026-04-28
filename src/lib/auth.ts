import { createHmac, timingSafeEqual } from 'crypto'

const COOKIE_PAYLOAD = 'admin:authenticated'

function getSecret(): string {
  const secret = process.env.ADMIN_SECRET
  if (!secret) throw new Error('ADMIN_SECRET env var is required')
  return secret
}

export function createSessionCookie(): string {
  const secret = getSecret()
  const signature = createHmac('sha256', secret).update(COOKIE_PAYLOAD).digest('hex')
  return `${COOKIE_PAYLOAD}.${signature}`
}

export function verifySessionCookie(cookie: string): boolean {
  try {
    const secret = getSecret()
    const [payload, signature] = cookie.split('.')
    if (!payload || !signature) return false

    const expected = createHmac('sha256', secret).update(payload).digest('hex')
    const sigBuf = Buffer.from(signature, 'hex')
    const expBuf = Buffer.from(expected, 'hex')

    if (sigBuf.length !== expBuf.length) return false
    return timingSafeEqual(sigBuf, expBuf)
  } catch {
    return false
  }
}
