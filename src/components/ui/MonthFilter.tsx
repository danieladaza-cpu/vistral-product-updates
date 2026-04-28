'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import type { Lang } from '@/types/update'

interface MonthFilterProps {
  months: string[]
  currentMonth: string
  filterLabel: string
  allLabel: string
  lang: Lang
}

function formatMonth(ym: string, lang: Lang): string {
  const [y, m] = ym.split('-').map(Number)
  const date = new Date(y, (m ?? 1) - 1, 1)
  const str = date.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', {
    month: 'long',
    year: 'numeric',
  })
  return lang === 'es' ? str.charAt(0).toUpperCase() + str.slice(1) : str
}

const chip = cn(
  'rounded-[var(--prophero-radius-full)] border px-3 py-1.5 text-sm font-medium transition-colors'
)

export function MonthFilter({
  months,
  currentMonth,
  filterLabel,
  allLabel,
  lang,
}: MonthFilterProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function setMonth(month: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (month) {
      params.set('month', month)
    } else {
      params.delete('month')
    }
    router.push(`${pathname}?${params.toString()}`)
  }

  if (months.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 shrink-0 text-sm text-[var(--prophero-text-muted)]">{filterLabel}:</span>
      <button
        type="button"
        onClick={() => setMonth('')}
        className={cn(
          chip,
          !currentMonth
            ? 'border-[var(--prophero-border-blue)] bg-[var(--prophero-action-primary-bg)] text-[var(--prophero-action-primary-fg)]'
            : 'border-[var(--prophero-border)] bg-transparent text-[var(--prophero-text-secondary)] hover:border-[var(--prophero-border-hover)] hover:bg-[var(--prophero-surface-hover)]'
        )}
      >
        {allLabel}
      </button>
      {months.map((ym) => (
        <button
          key={ym}
          type="button"
          onClick={() => setMonth(currentMonth === ym ? '' : ym)}
          className={cn(
            chip,
            currentMonth === ym
              ? 'border-[var(--prophero-border-blue)] bg-[var(--prophero-action-primary-bg)] text-[var(--prophero-action-primary-fg)]'
              : 'border-[var(--prophero-border)] bg-transparent text-[var(--prophero-text-secondary)] hover:border-[var(--prophero-border-hover)] hover:bg-[var(--prophero-surface-hover)]'
          )}
        >
          {formatMonth(ym, lang)}
        </button>
      ))}
    </div>
  )
}
