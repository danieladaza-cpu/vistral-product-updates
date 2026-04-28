import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { User } from 'lucide-react'
import { getUpdateById, getAllUpdateIds } from '@/lib/api'
import { getTranslations, isValidLang } from '@/lib/i18n'
import { DriveVideoPlayer } from '@/components/ui/DriveVideoPlayer'
import { MarkdownRenderer } from '@/components/ui/MarkdownRenderer'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'
import { getProductForModule } from '@/lib/products'
import type { Lang } from '@/types/update'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ lang: string; id: string }>
}

export async function generateStaticParams() {
  const ids = getAllUpdateIds()
  const langs: Lang[] = ['es', 'en']
  return langs.flatMap((lang) => ids.map((id) => ({ lang, id })))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, id } = await params
  if (!isValidLang(lang)) return {}

  const update = getUpdateById(id)
  if (!update) return {}

  const content = update.content[lang as Lang]
  return {
    title: `${content.tldr} | Product Updates`,
    description: content.tldr,
  }
}

export default async function UpdateDetailPage({ params }: PageProps) {
  const { lang, id } = await params

  if (!isValidLang(lang)) notFound()

  const validLang = lang as Lang
  const update = getUpdateById(id)

  if (!update) notFound()

  const t = getTranslations(validLang)
  const content = update.content[validLang]
  const product = getProductForModule(update.module)

  const readMoreUrl = [update.moreInfoUrl, update.documentationUrl]
    .map((u) => (typeof u === 'string' ? u.trim() : ''))
    .find((u) => u.length > 0 && (u.startsWith('http://') || u.startsWith('https://')))

  return (
    <div className="container-margin pt-6 pb-12">
      <Link
        href={`/${validLang}`}
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-[var(--prophero-text-brand)] hover:text-[var(--prophero-text-brand-hover)] transition-colors"
      >
        {t.update.backToList}
      </Link>

      <article className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-[-2px] text-[var(--prophero-text-primary)] mb-2">
          {content.tldr}
        </h1>

        <div className="mb-8 flex flex-wrap items-center gap-3">
          <time
            dateTime={update.date}
            className="text-sm text-[var(--prophero-text-muted)]"
          >
            {formatDate(update.date, validLang)}
          </time>
          {update.author && (
            <span className="flex items-center gap-1.5 text-sm text-[var(--prophero-text-secondary)]">
              <User className="h-4 w-4 text-[var(--prophero-text-muted)]" aria-hidden />
              {update.author}
            </span>
          )}
          {product ? (
            <Badge
              variant="product"
              style={{
                color: product.color,
                backgroundColor: product.colorBg,
                border: `1px solid ${product.colorBorder}`,
              }}
            >
              {product.name[validLang]}
            </Badge>
          ) : (
            <Badge variant="module">{update.module}</Badge>
          )}
          {[...update.departments.ops, ...update.departments.rev]
            .filter((d) => d.length > 0)
            .map((dept) => (
              <Badge key={dept} variant="neutral">{dept}</Badge>
            ))}
        </div>

        {update.media.videoUrl && (
          <div className="mb-10">
            <DriveVideoPlayer
              videoUrl={update.media.videoUrl}
              title={content.tldr}
              className="rounded-[var(--prophero-radius-2xl)] shadow-[var(--prophero-shadow-lg)]"
            />
          </div>
        )}

        <MarkdownRenderer content={content.body} />

        {update.attachments && update.attachments.length > 0 && (
          <div className="mt-10">
            <h2 className="mb-4 text-xl font-semibold text-[var(--prophero-text-primary)]">
              {validLang === 'es' ? 'Fotos adjuntas' : 'Attached photos'}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {update.attachments.map((url) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-[var(--prophero-radius-lg)] border border-[var(--prophero-border)] transition-all hover:shadow-[var(--prophero-shadow-lg)] hover:border-[var(--prophero-border-hover)]"
                >
                  <Image
                    src={url}
                    alt=""
                    width={600}
                    height={400}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    unoptimized
                  />
                </a>
              ))}
            </div>
          </div>
        )}

        {readMoreUrl && (
          <div className="mt-10">
            <a
              href={readMoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[var(--prophero-radius-full)] border border-[var(--prophero-border)] bg-[var(--prophero-surface)] px-5 py-2.5 text-sm font-medium text-[var(--prophero-text-secondary)] transition-colors hover:bg-[var(--prophero-surface-hover)] hover:text-[var(--prophero-text-primary)]"
            >
              {t.update.learnMore}
            </a>
          </div>
        )}
      </article>
    </div>
  )
}
