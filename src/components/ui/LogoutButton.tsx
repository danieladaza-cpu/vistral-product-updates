'use client'

import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import type { Lang } from '@/types/update'

interface LogoutButtonProps {
  label: string
  lang: Lang
}

export function LogoutButton({ label, lang }: LogoutButtonProps) {
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push(`/${lang}/admin/login`)
  }

  return (
    <button
      onClick={handleLogout}
      className="inline-flex items-center gap-2 rounded-lg border border-[var(--prophero-border)] px-3 py-2 text-sm font-medium text-[var(--prophero-text-secondary)] transition-colors hover:border-[rgba(255,95,87,0.3)] hover:text-[#ff9590]"
    >
      <LogOut className="h-4 w-4" />
      {label}
    </button>
  )
}
