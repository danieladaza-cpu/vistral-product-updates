'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

interface ModuleFilterProps {
  modules: string[]
  currentModule: string
  filterLabel: string
  allLabel: string
}

export function ModuleFilter({
  modules,
  currentModule,
  filterLabel,
  allLabel,
}: ModuleFilterProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function setModule(module: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (module) {
      params.set('module', module)
    } else {
      params.delete('module')
    }
    router.push(`${pathname}?${params.toString()}`)
  }

  if (modules.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-[var(--prophero-gray-500)] mr-1">
        {filterLabel}:
      </span>
      <button
        type="button"
        onClick={() => setModule('')}
        className={cn(
          'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
          !currentModule
            ? 'bg-[var(--prophero-blue-500)] text-white'
            : 'bg-white border border-[var(--prophero-gray-200)] text-[var(--prophero-gray-600)] hover:border-[var(--prophero-blue-300)]'
        )}
      >
        {allLabel}
      </button>
      {modules.map((mod) => (
        <button
          key={mod}
          type="button"
          onClick={() => setModule(currentModule === mod ? '' : mod)}
          className={cn(
            'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
            currentModule === mod
              ? 'bg-[var(--prophero-blue-500)] text-white'
              : 'bg-white border border-[var(--prophero-gray-200)] text-[var(--prophero-gray-600)] hover:border-[var(--prophero-blue-300)]'
          )}
        >
          {mod}
        </button>
      ))}
    </div>
  )
}
