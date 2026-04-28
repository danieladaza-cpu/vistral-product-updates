'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { cn } from '@/lib/utils'

interface UpdatesSearchInputProps {
  placeholder: string
  className?: string
}

export function UpdatesSearchInput({ placeholder, className }: UpdatesSearchInputProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const qFromUrl = searchParams.get('q') ?? ''
  const [value, setValue] = useState(qFromUrl)

  useEffect(() => {
    setValue(qFromUrl)
  }, [qFromUrl])

  useEffect(() => {
    const handle = window.setTimeout(() => {
      const trimmed = value.trim()
      const params = new URLSearchParams(searchParams.toString())
      const current = params.get('q') ?? ''
      if (trimmed === current) return

      if (trimmed) params.set('q', trimmed)
      else params.delete('q')

      const qs = params.toString()
      router.push(qs ? `${pathname}?${qs}` : pathname)
    }, 300)
    return () => window.clearTimeout(handle)
  }, [value, pathname, router, searchParams])

  return (
    <div
      className={cn(
        'relative w-full min-w-0 flex-1 overflow-hidden rounded-[var(--prophero-radius-full)]',
        'border border-[var(--prophero-border)]/45',
        'bg-[color-mix(in_srgb,var(--prophero-surface)_38%,transparent)]',
        'shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_4px_24px_-8px_rgba(0,0,0,0.35)]',
        'backdrop-blur-xl backdrop-saturate-150',
        'transition-[box-shadow,border-color] duration-200',
        'focus-within:border-[var(--prophero-border-focus)]/55',
        'focus-within:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_0_0_2px_rgba(88,149,255,0.18),0_8px_32px_-12px_rgba(0,0,0,0.4)]',
        className
      )}
    >
      <Search
        className="pointer-events-none absolute left-4 top-1/2 z-[1] h-4 w-4 -translate-y-1/2 text-[var(--prophero-gray-500)]"
        strokeWidth={2}
        aria-hidden
      />
      <Input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        aria-label={placeholder}
        className={cn(
          'min-h-10 border-0 bg-transparent pl-10 pr-4 shadow-none',
          'focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-transparent'
        )}
      />
    </div>
  )
}
