'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import type { Lang } from '@/types/update'

interface LanguageSwitcherProps {
  currentLang: Lang
  className?: string
}

export function LanguageSwitcher({ currentLang, className }: LanguageSwitcherProps) {
  const pathname = usePathname()

  function getAlternatePath(targetLang: Lang): string {
    const segments = pathname.split('/')
    segments[1] = targetLang
    return segments.join('/')
  }

  return (
    <div
      className={cn(
        'flex items-center gap-1 rounded-full border border-[var(--prophero-border)] p-0.5',
        className
      )}
      role="navigation"
      aria-label="Language switcher"
    >
      {(['en', 'es'] as Lang[]).map((lang) => (
        <Link
          key={lang}
          href={getAlternatePath(lang)}
          className={cn(
            'rounded-full px-3 py-1 text-[12px] font-semibold tracking-wide transition-colors',
            currentLang === lang
              ? 'bg-[var(--brand-blue)] text-white'
              : 'text-[var(--prophero-text-muted)] hover:text-[var(--prophero-text-primary)]'
          )}
          aria-current={currentLang === lang ? 'page' : undefined}
        >
          {lang.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}
