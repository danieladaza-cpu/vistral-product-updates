import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import {
  getAllUpdates,
  getUpdatesByProduct,
  getAvailableMonths,
  filterUpdatesByQuery,
} from '@/lib/api'
import { getTranslations, isValidLang } from '@/lib/i18n'
import { PRODUCTS } from '@/lib/products'
import { UpdateCard } from '@/components/ui/UpdateCard'
import { VistralModuleLinks } from '@/components/ui/VistralModuleLinks'
import { ProductSelector } from '@/components/ui/ProductSelector'
import { MonthFilter } from '@/components/ui/MonthFilter'
import { UpdatesSearchInput } from '@/components/ui/UpdatesSearchInput'
import type { Lang } from '@/types/update'

interface PageProps {
  params: Promise<{ lang: string }>
  searchParams: Promise<{ product?: string; month?: string; q?: string }>
}

export default async function UpdatesListPage({ params, searchParams }: PageProps) {
  const { lang } = await params
  const { product: productFilter, month: monthFilter, q: queryParam } = await searchParams

  if (!isValidLang(lang)) notFound()

  const validLang = lang as Lang
  const t = getTranslations(validLang)

  let updates = productFilter
    ? getUpdatesByProduct(productFilter, { month: monthFilter })
    : getAllUpdates({ month: monthFilter })

  if (queryParam?.trim()) {
    updates = filterUpdatesByQuery(updates, queryParam)
  }

  const availableMonths = getAvailableMonths()
  const currentProduct = PRODUCTS.find((p) => p.id === productFilter)

  return (
    <>
      {/* Hero */}
      <section className="updates-hero">
        <div className="updates-hero-badge">
          <span className="updates-hero-badge-dot" aria-hidden />
          <span>{t.hero.badge}</span>
        </div>

        <h1>
          {t.hero.titlePre}
          <span className="gradient-text">{t.hero.titleHighlight}</span>
        </h1>

        <p className="subtitle">{t.hero.subtitle}</p>
      </section>

      {/* Product Selector */}
      <Suspense fallback={null}>
        <ProductSelector
          currentProduct={productFilter ?? ''}
          allLabel={t.filters.allProducts}
          lang={validLang}
        />
      </Suspense>

      {/* Búsqueda + mes: franja a ancho completo, pegada a los tabs */}
      <Suspense fallback={null}>
        <section
          className="w-full border-b border-[var(--prophero-border)] bg-[var(--prophero-bg)]/95 backdrop-blur-[16px]"
          aria-label={validLang === 'es' ? 'Buscar y filtrar' : 'Search and filter'}
        >
          <div className="container-margin flex flex-col gap-3 py-3 sm:flex-row sm:items-stretch sm:gap-[var(--prophero-gutter-lg)]">
            <UpdatesSearchInput placeholder={t.filters.searchPlaceholder} />
            <div className="flex w-full shrink-0 items-center sm:w-auto sm:min-w-[min(100%,14rem)]">
              <MonthFilter
                months={availableMonths}
                currentMonth={monthFilter ?? ''}
                filterLabel={t.filters.filterByMonth}
                allLabel={t.filters.all}
                lang={validLang}
              />
            </div>
          </div>
        </section>
      </Suspense>

      {/* Feed */}
      <div className="container-margin pb-10 pt-6 md:pt-8">
        {productFilter === 'vistral' && (
          <VistralModuleLinks
            lang={validLang}
            copy={{
              moduleLinksTitle: t.vistral.moduleLinksTitle,
              moduleLinkNewTab: t.vistral.moduleLinkNewTab,
            }}
          />
        )}

        {/* Product CTA banner — shown when a product with a public URL is selected */}
        {currentProduct?.url && (
          <div className="mb-6 flex flex-col gap-3 rounded-[var(--prophero-radius-xl)] border border-[var(--prophero-border-blue)]/40 bg-[var(--prophero-surface)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-semibold text-[var(--prophero-text-primary)]">
                {currentProduct.name[validLang]}
              </p>
              <p className="text-xs text-[var(--prophero-text-secondary)]">
                {new URL(currentProduct.url).hostname.replace(/^www\./, '')}
              </p>
            </div>
            <a
              href={currentProduct.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.filters.visitSite} ${currentProduct.siteName ?? currentProduct.name[validLang]}`}
              className="group inline-flex w-fit items-center gap-2 rounded-[var(--prophero-radius-full)] bg-[var(--prophero-action-primary-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--prophero-action-primary-fg)] transition-opacity hover:opacity-85"
            >
              {t.filters.visitSite} {currentProduct.siteName ?? currentProduct.name[validLang]}
              <ArrowUpRight
                aria-hidden
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        )}

        <div className="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--prophero-border)] pb-4">
          {currentProduct && (
            <span className="text-lg font-semibold tracking-[-1px] text-[var(--prophero-text-primary)]">
              {currentProduct.name[validLang]}
            </span>
          )}
          <span className="text-sm text-[var(--prophero-text-secondary)]">
            {updates.length} {t.filters.results}
          </span>
        </div>

        {/* Grid */}
        {updates.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-[var(--prophero-radius-2xl)] border border-dashed border-[var(--prophero-border)] p-16 text-center">
            <p className="text-lg font-medium text-[var(--prophero-text-secondary)]">
              {t.filters.emptyState}
            </p>
            <p className="text-sm text-[var(--prophero-text-muted)]">
              {t.filters.emptyStateDesc}
            </p>
          </div>
        ) : (
          <div className="animate-fade-in grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {updates.map((update) => (
              <UpdateCard
                key={update.id}
                update={update}
                lang={validLang}
                t={{
                  readMore: t.update.readMore,
                  module: t.update.module,
                  departments: t.update.departments,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
