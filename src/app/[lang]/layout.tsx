import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Header } from '@/components/ui/Header'
import { getTranslations, isValidLang, langs } from '@/lib/i18n'
import type { Lang } from '@/types/update'

interface LangLayoutProps {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}

export async function generateStaticParams() {
  return langs.map((lang) => ({ lang }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  if (!isValidLang(lang)) return {}
  const t = getTranslations(lang as Lang)
  return {
    title: t.site.title,
    description: t.site.description,
  }
}

export default async function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } = await params

  if (!isValidLang(lang)) {
    notFound()
  }

  const validLang = lang as Lang
  const t = getTranslations(validLang)

  return (
    <>
      <Header lang={validLang} siteTitle={t.site.title} backToHomeLabel={t.nav.backToHome} />
      <main className="min-h-[calc(100vh-var(--site-header-height))]">{children}</main>
      <footer className="border-t border-[var(--prophero-border)] py-8 mt-16">
        <div className="container-margin flex flex-col items-center gap-3 text-sm text-[var(--prophero-text-muted)]">
          <span>© {new Date().getFullYear()} PropHero — Product Updates</span>
          <a
            href={`/${validLang}/admin`}
            className="text-xs text-[var(--prophero-text-muted)] transition-colors hover:text-[var(--brand-blue)]"
          >
            Admin
          </a>
        </div>
      </footer>
    </>
  )
}
