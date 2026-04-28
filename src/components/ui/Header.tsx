import Link from 'next/link'
import Image from 'next/image'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'
import type { Lang } from '@/types/update'

interface HeaderProps {
  lang: Lang
  siteTitle: string
  backToHomeLabel?: string
}

export function Header({ lang, siteTitle, backToHomeLabel }: HeaderProps) {
  return (
    <header className="sticky top-0 z-[var(--prophero-z-header)] border-b border-[var(--prophero-border)] bg-[var(--prophero-bg)]/95 backdrop-blur-[16px]">
      <div className="container-margin flex h-16 items-center justify-between">
        <Link
          href={`/${lang}`}
          className="flex items-center gap-3 transition-opacity hover:opacity-80"
          aria-label={backToHomeLabel ?? siteTitle}
          title={backToHomeLabel ?? siteTitle}
        >
          <Image
            src="/prophero-logo.svg"
            alt="PropHero"
            width={323}
            height={70}
            priority
            className="h-7 w-auto"
            style={{ filter: 'var(--prophero-logo-filter)' }}
          />
          <span className="h-5 w-px bg-[var(--prophero-text-muted)]/40" aria-hidden="true" />
          <span className="text-sm font-medium tracking-wide text-[var(--prophero-text-muted)]">
            Product Updates
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LanguageSwitcher currentLang={lang} />
        </div>
      </div>
    </header>
  )
}
