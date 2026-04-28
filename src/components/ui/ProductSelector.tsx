'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { PRODUCTS } from '@/lib/products'
import type { Lang } from '@/types/update'

interface ProductSelectorProps {
  currentProduct: string
  allLabel: string
  lang: Lang
}

function ProductIcon({ icon, className }: { icon: string; className?: string }) {
  const cls = cn('h-4 w-4 shrink-0', className)

  switch (icon) {
    case 'map':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
          <line x1="8" y1="2" x2="8" y2="18" />
          <line x1="16" y1="6" x2="16" y2="22" />
        </svg>
      )
    case 'monitor':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      )
    case 'user':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      )
    case 'bot':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 8V4H8" />
          <rect x="4" y="8" width="16" height="12" rx="2" />
          <path d="M2 14h2" />
          <path d="M20 14h2" />
          <path d="M15 13v2" />
          <path d="M9 13v2" />
        </svg>
      )
    default:
      return null
  }
}

const tabBtnBase =
  'flex min-h-10 flex-1 items-center justify-center gap-2 rounded-[var(--prophero-radius-full)] border px-4 py-2 text-sm font-medium transition-colors'

export function ProductSelector({ currentProduct, allLabel, lang }: ProductSelectorProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function setProduct(productId: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (productId) {
      params.set('product', productId)
    } else {
      params.delete('product')
    }
    params.delete('month')
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="sticky top-[var(--site-header-height)] z-[var(--prophero-z-tabs)] border-b border-[var(--prophero-border)] bg-[var(--prophero-bg)]/95 backdrop-blur-[16px]">
      <div className="container-margin py-3">
        <div
          className="mx-auto flex max-w-4xl flex-wrap justify-center gap-1 rounded-[var(--prophero-radius-full)] border border-[var(--prophero-border)] bg-[var(--prophero-surface)] p-1"
          role="tablist"
          aria-label={lang === 'es' ? 'Plataforma' : 'Platform'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={!currentProduct}
            onClick={() => setProduct('')}
            className={cn(
              tabBtnBase,
              !currentProduct
                ? 'border-[var(--prophero-border-blue)] bg-[var(--prophero-action-primary-bg)] text-[var(--prophero-action-primary-fg)]'
                : 'border-transparent text-[var(--prophero-text-secondary)] hover:bg-[var(--prophero-surface-hover)] hover:text-[var(--prophero-text-primary)]'
            )}
          >
            {allLabel}
          </button>

          {PRODUCTS.map((product) => (
            <button
              key={product.id}
              type="button"
              role="tab"
              aria-selected={currentProduct === product.id}
              onClick={() => setProduct(currentProduct === product.id ? '' : product.id)}
              className={cn(
                tabBtnBase,
                currentProduct === product.id
                  ? 'border-[var(--prophero-border-blue)] bg-[var(--prophero-action-primary-bg)] text-[var(--prophero-action-primary-fg)]'
                  : 'border-transparent text-[var(--prophero-text-secondary)] hover:bg-[var(--prophero-surface-hover)] hover:text-[var(--prophero-text-primary)]'
              )}
            >
              <ProductIcon icon={product.icon} />
              <span className="hidden sm:inline">{product.name[lang]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
