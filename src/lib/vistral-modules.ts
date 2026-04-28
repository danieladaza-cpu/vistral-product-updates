import type { Lang } from '@/types/update'

export interface VistralModule {
  name: { es: string; en: string }
  /** Simplified host/path shown in gray, without protocol */
  displayUrl: string
  href: string
}

export const VISTRAL_MODULES: VistralModule[] = [
  {
    name: {
      en: 'Vistral Supply and Settlements',
      es: 'Vistral Supply and Settlements',
    },
    displayUrl: 'www.vistral.io/supply',
    href: 'https://www.vistral.io/supply',
  },
  {
    name: {
      en: 'Vistral Rentals',
      es: 'Vistral Rentals',
    },
    displayUrl: 'rentals-vistral.vercel.app',
    href: 'https://rentals-vistral.vercel.app/rentals',
  },
  {
    name: {
      en: 'Vistral Reno',
      es: 'Vistral Reno',
    },
    displayUrl: 'reno.vistral.io',
    href: 'https://reno.vistral.io/login',
  },
]

export function getVistralModuleLabel(mod: VistralModule, lang: Lang) {
  return mod.name[lang] ?? mod.name.en
}

/** Texto del chip: nombre sin el prefijo comercial "Vistral " */
export function getVistralButtonLabel(mod: VistralModule, lang: Lang) {
  const full = getVistralModuleLabel(mod, lang)
  const trimmed = full.replace(/^\s*Vistral\s+/i, '').trim()
  return trimmed.length > 0 ? trimmed : full
}
