import Link from 'next/link'
import Image from 'next/image'
import { Badge } from './Badge'
import { cn, formatDate, getDriveThumbnailUrl } from '@/lib/utils'
import { getProductForModule } from '@/lib/products'
import type { Update, Lang } from '@/types/update'

interface UpdateCardProps {
  update: Update
  lang: Lang
  t: {
    readMore: string
    module: string
    departments: string
  }
  className?: string
}

export function UpdateCard({ update, lang, t, className }: UpdateCardProps) {
  const content = update.content[lang]
  const thumbnailUrl = getDriveThumbnailUrl(update.media.thumbnailUrl)
  const product = getProductForModule(update.module)

  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-[var(--prophero-radius-2xl)] border border-[var(--prophero-border-elevated)] bg-[var(--prophero-surface)] transition-all duration-200 hover:border-[var(--prophero-border)] hover:shadow-[var(--prophero-shadow-lg)] hover:-translate-y-0.5',
        className
      )}
    >
      <Link href={`/${lang}/update/${update.id}`} className="block overflow-hidden">
        <div className="relative aspect-video w-full bg-[rgba(255,255,255,0.04)]">
          {thumbnailUrl ? (
            <Image
              src={thumbnailUrl}
              alt={content.tldr}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#eaf0ff] to-[#cfe1ff]">
              <Image
                src="/prophero-logo.svg"
                alt="PropHero"
                width={180}
                height={39}
                className="h-auto w-[55%] max-w-[200px] opacity-90 transition-transform duration-300 group-hover:scale-105"
                unoptimized
              />
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          {product ? (
            <Badge
              variant="product"
              style={{
                color: product.color,
                backgroundColor: product.colorBg,
                border: `1px solid ${product.colorBorder}`,
              }}
            >
              {product.name[lang]}
            </Badge>
          ) : (
            <Badge variant="module">{update.module}</Badge>
          )}
          <time
            dateTime={update.date}
            className="text-xs text-[var(--prophero-text-muted)]"
          >
            {formatDate(update.date, lang)}
          </time>
        </div>

        <Link href={`/${lang}/update/${update.id}`}>
          <p className="text-base font-medium leading-snug text-[var(--prophero-text-primary)] line-clamp-3 transition-colors hover:text-[var(--prophero-text-brand)]">
            {content.tldr}
          </p>
        </Link>

        <Link
          href={`/${lang}/update/${update.id}`}
          className="mt-auto text-sm font-medium text-[var(--prophero-text-brand)] transition-colors hover:text-[var(--prophero-text-brand-hover)]"
        >
          {t.readMore} →
        </Link>
      </div>
    </article>
  )
}
