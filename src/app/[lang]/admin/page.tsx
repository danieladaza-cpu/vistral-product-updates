import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Pencil } from 'lucide-react'
import { getAllUpdates } from '@/lib/api'
import { getTranslations, isValidLang } from '@/lib/i18n'
import { formatDate } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'
import { LogoutButton } from '@/components/ui/LogoutButton'
import { getProductForModule } from '@/lib/products'
import type { Lang } from '@/types/update'

interface PageProps {
  params: Promise<{ lang: string }>
}

export default async function AdminPage({ params }: PageProps) {
  const { lang } = await params
  if (!isValidLang(lang)) notFound()

  const validLang = lang as Lang
  const t = getTranslations(validLang)
  const updates = getAllUpdates()

  return (
    <div className="container-margin py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[var(--prophero-text-primary)]">
            {t.admin.title}
          </h1>
          <p className="mt-1 text-sm text-[var(--prophero-text-muted)]">
            {updates.length} {t.filters.results}
          </p>
        </div>
        <LogoutButton label={t.admin.logout} lang={validLang} />
      </div>

      {updates.length === 0 ? (
        <p className="text-[var(--prophero-text-secondary)]">{t.admin.noArticles}</p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[var(--prophero-border)]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--prophero-border)] bg-[var(--prophero-surface)]">
              <tr>
                <th className="px-4 py-3 font-medium text-[var(--prophero-text-secondary)]">
                  {validLang === 'es' ? 'Título' : 'Title'}
                </th>
                <th className="px-4 py-3 font-medium text-[var(--prophero-text-secondary)]">
                  {t.admin.date}
                </th>
                <th className="px-4 py-3 font-medium text-[var(--prophero-text-secondary)]">
                  {validLang === 'es' ? 'Plataforma' : 'Platform'}
                </th>
                <th className="px-4 py-3 font-medium text-[var(--prophero-text-secondary)]">
                  {t.admin.actions}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--prophero-border)]">
              {updates.map((update) => {
                const product = getProductForModule(update.module)
                return (
                  <tr key={update.id} className="transition-colors hover:bg-[var(--prophero-surface)]">
                    <td className="px-4 py-3 max-w-md">
                      <span className="font-medium text-[var(--prophero-text-primary)] line-clamp-2">
                        {update.content[validLang].tldr}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[var(--prophero-text-muted)]">
                      {formatDate(update.date, validLang)}
                    </td>
                    <td className="px-4 py-3">
                      {product ? (
                        <Badge
                          variant="product"
                          style={{
                            color: product.color,
                            backgroundColor: `${product.color}12`,
                            border: `1px solid ${product.color}30`,
                          }}
                        >
                          {product.name[validLang]}
                        </Badge>
                      ) : (
                        <Badge variant="module">{update.module}</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/${validLang}/admin/edit/${update.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--prophero-border)] px-3 py-1.5 text-sm font-medium text-[var(--prophero-text-secondary)] transition-colors hover:border-[var(--prophero-border-blue)] hover:text-[var(--brand-blue)]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        {t.admin.edit}
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
