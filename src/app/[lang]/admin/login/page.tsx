'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import type { Lang } from '@/types/update'

const labels = {
  es: {
    title: 'Acceso administrador',
    password: 'Contraseña',
    login: 'Iniciar sesión',
    error: 'Contraseña incorrecta',
  },
  en: {
    title: 'Admin access',
    password: 'Password',
    login: 'Sign in',
    error: 'Wrong password',
  },
} as const

export default function AdminLoginPage() {
  const { lang } = useParams<{ lang: string }>()
  const router = useRouter()
  const t = labels[(lang as Lang) ?? 'en'] ?? labels.en

  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (!res.ok) {
        setError(t.error)
        setLoading(false)
        return
      }

      router.push(`/${lang}/admin`)
    } catch {
      setError(t.error)
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-var(--site-header-height))] items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Image
            src="/prophero-logo.svg"
            alt="Logo"
            width={161}
            height={35}
            className="h-9 w-auto brightness-0 invert"
            priority
          />
        </div>

        <h1 className="mb-6 text-center text-2xl font-bold text-[var(--prophero-text-primary)]">
          {t.title}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-[var(--prophero-text-secondary)]"
            >
              {t.password}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              className="w-full rounded-[var(--prophero-radius-md)] border border-[var(--prophero-border)] bg-[var(--prophero-elevated)] px-3 py-2 text-sm text-[var(--prophero-text-primary)] outline-none transition-colors focus:border-[var(--prophero-border-focus)]"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-[var(--prophero-radius-full)] bg-[var(--prophero-action-primary-bg)] px-4 py-2.5 text-sm font-medium text-[var(--prophero-action-primary-fg)] transition-colors hover:opacity-90 disabled:opacity-50"
          >
            {loading ? '...' : t.login}
          </button>
        </form>
      </div>
    </div>
  )
}
