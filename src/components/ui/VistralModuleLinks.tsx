import { ArrowUpRight } from 'lucide-react'
import { getVistralButtonLabel, getVistralModuleLabel, VISTRAL_MODULES } from '@/lib/vistral-modules'
import type { Lang } from '@/types/update'

const chipClass =
  'group inline-flex max-w-full items-center justify-center gap-1.5 rounded-[var(--prophero-radius-full)] border border-[var(--prophero-border-blue)] bg-[var(--prophero-action-primary-bg)] px-3 py-1.5 text-sm font-medium text-[var(--prophero-action-primary-fg)] transition-colors hover:opacity-90'

type VistralCopy = {
  moduleLinksTitle: string
  moduleLinkNewTab: string
}

interface VistralModuleLinksProps {
  lang: Lang
  copy: VistralCopy
}

export function VistralModuleLinks({ lang, copy }: VistralModuleLinksProps) {
  return (
    <div className="mb-6">
      <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--prophero-border)] pb-4">
        <span className="text-lg font-semibold tracking-[-1px] text-[var(--prophero-text-primary)]">
          {copy.moduleLinksTitle}
        </span>
      </div>
      <nav
        className="flex flex-wrap items-center gap-2"
        aria-label={copy.moduleLinksTitle}
      >
        {VISTRAL_MODULES.map((mod) => {
          const fullName = getVistralModuleLabel(mod, lang)
          const label = getVistralButtonLabel(mod, lang)
          return (
            <a
              key={mod.href}
              href={mod.href}
              target="_blank"
              rel="noopener noreferrer"
              className={chipClass}
              aria-label={`${fullName} (${copy.moduleLinkNewTab})`}
            >
              {label}
              <ArrowUpRight
                aria-hidden
                className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )
        })}
      </nav>
    </div>
  )
}
