export interface Product {
  id: string
  name: { es: string; en: string }
  icon: string
  color: string
  colorBg: string
  colorBorder: string
  moduleMapping: string[]
  /** Public product landing URL. When set, a "Visit site" CTA is shown in the filtered view. */
  url?: string
  /** Display name used in the CTA banner. Defaults to product name when not set. */
  siteName?: string
}

export const PRODUCTS: Product[] = [
  {
    id: 'investmap',
    name: { es: 'InvestMap', en: 'InvestMap' },
    icon: 'map',
    color: '#cfe1ff',       // spaceblue.200
    colorBg: '#141d57',     // spaceblue.950
    colorBorder: '#182c90', // spaceblue.900
    moduleMapping: ['AI Squad'],
    url: 'https://investmap.live',
  },
  {
    id: 'vistral',
    name: { es: 'Vistral', en: 'Vistral' },
    icon: 'monitor',
    color: '#ffffff',       // white
    colorBg: '#334155',     // slate.700
    colorBorder: '#475569', // slate.600
    moduleMapping: ['Vistral', 'Vistral lab'],
  },
  {
    id: 'investor-portal',
    name: { es: 'Investor Portal', en: 'Investor Portal' },
    icon: 'user',
    color: '#d4d4d8',       // zinc.300
    colorBg: '#1e293b',     // slate.800
    colorBorder: '#334155', // slate.700
    moduleMapping: ['CX'],
  },
  {
    id: 'ai-agents',
    name: { es: 'AI Agents', en: 'AI Agents' },
    icon: 'bot',
    color: '#8dbbff',       // spaceblue.300
    colorBg: '#0f172a',     // slate.900
    colorBorder: '#141d57', // spaceblue.950
    moduleMapping: ['AI Agents'],
    url: 'https://www.prophero-agents.com',
    siteName: 'Agents Hub',
  },
] as const

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function getProductForModule(moduleName: string): Product | undefined {
  return PRODUCTS.find((p) => p.moduleMapping.includes(moduleName))
}
