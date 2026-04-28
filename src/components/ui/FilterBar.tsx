'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

interface FilterBarProps {
  modules: string[]
  departments: string[]
  currentModule: string
  currentDepartment: string
  t: {
    all: string
    filterByModule: string
    filterByDepartment: string
    clearFilters: string
  }
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200',
        active
          ? 'bg-[var(--prophero-blue-500)] text-white shadow-sm'
          : 'bg-white text-[var(--prophero-gray-600)] border border-[var(--prophero-gray-200)] hover:border-[var(--prophero-blue-300)] hover:text-[var(--prophero-blue-600)]'
      )}
    >
      {children}
    </button>
  )
}

export function FilterBar({
  modules,
  departments,
  currentModule,
  currentDepartment,
  t,
}: FilterBarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`${pathname}?${params.toString()}`)
  }

  const hasFilters = currentModule || currentDepartment

  return (
    <div className="space-y-6">
      {/* Header: title + clear */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-semibold text-[var(--prophero-gray-700)]">
          {t.filterByModule} · {t.filterByDepartment}
        </span>
        {hasFilters && (
          <button
            type="button"
            onClick={() => router.push(pathname)}
            className="text-sm font-medium text-[var(--prophero-blue-600)] hover:text-[var(--prophero-blue-700)] transition-colors"
          >
            {t.clearFilters}
          </button>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        {/* Module filter */}
        <div className="rounded-xl border border-[var(--prophero-gray-200)] bg-white p-4">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--prophero-gray-500)]">
            {t.filterByModule}
          </p>
          <div className="flex flex-wrap gap-2">
            <FilterChip
              active={!currentModule}
              onClick={() => updateFilter('module', '')}
            >
              {t.all}
            </FilterChip>
            {modules.map((mod) => (
              <FilterChip
                key={mod}
                active={currentModule === mod}
                onClick={() => updateFilter('module', currentModule === mod ? '' : mod)}
              >
                {mod}
              </FilterChip>
            ))}
          </div>
        </div>

        {/* Department filter */}
        {departments.length > 0 && (
          <div className="rounded-xl border border-[var(--prophero-gray-200)] bg-white p-4">
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--prophero-gray-500)]">
              {t.filterByDepartment}
            </p>
            <div className="flex flex-wrap gap-2">
              <FilterChip
                active={!currentDepartment}
                onClick={() => updateFilter('dept', '')}
              >
                {t.all}
              </FilterChip>
              {departments.map((dept) => (
                <FilterChip
                  key={dept}
                  active={currentDepartment === dept}
                  onClick={() => updateFilter('dept', currentDepartment === dept ? '' : dept)}
                >
                  {dept}
                </FilterChip>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
