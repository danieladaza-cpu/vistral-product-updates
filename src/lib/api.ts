import fs from 'fs'
import path from 'path'
import type { Update, UpdateFilters } from '@/types/update'
import { PRODUCTS } from '@/lib/products'

const UPDATES_DIR = path.join(process.cwd(), 'src', 'data', 'updates')

/** Aplana arrays anidados a string[] (por si el JSON trae ops/rev como array de arrays) */
function flattenToStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value.flat(2).filter((x): x is string => typeof x === 'string' && x.length > 0)
}

function normalizeUpdate(raw: Record<string, unknown>): Update {
  const deps = raw.departments as Record<string, unknown> | undefined
  return {
    ...raw,
    departments: {
      ops: flattenToStringArray(deps?.ops),
      rev: flattenToStringArray(deps?.rev),
    },
  } as Update
}

function readAllUpdates(): Update[] {
  if (!fs.existsSync(UPDATES_DIR)) return []

  const files = fs.readdirSync(UPDATES_DIR).filter((f) => f.endsWith('.json'))

  return files
    .map((file) => {
      try {
        const raw = fs.readFileSync(path.join(UPDATES_DIR, file), 'utf-8')
        const parsed = JSON.parse(raw) as Record<string, unknown>
        return normalizeUpdate(parsed)
      } catch {
        return null
      }
    })
    .filter((u): u is Update => u !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getAllUpdates(filters?: UpdateFilters): Update[] {
  let updates = readAllUpdates()

  if (filters?.module) {
    updates = updates.filter((u) => u.module === filters.module)
  }

  if (filters?.department) {
    const dept = filters.department
    updates = updates.filter(
      (u) =>
        u.departments.ops.includes(dept) || u.departments.rev.includes(dept)
    )
  }

  if (filters?.month) {
    const month = filters.month
    updates = updates.filter((u) => u.date.startsWith(month))
  }

  return updates
}

export function getUpdateById(id: string): Update | null {
  return readAllUpdates().find((u) => u.id === id) ?? null
}

export function getAllModules(): string[] {
  const updates = readAllUpdates()
  return [...new Set(updates.map((u) => u.module))].sort()
}

export function getAllDepartments(): string[] {
  const updates = readAllUpdates()
  const depts = new Set<string>()
  updates.forEach((u) => {
    u.departments.ops.forEach((d) => depts.add(d))
    u.departments.rev.forEach((d) => depts.add(d))
  })
  return [...depts].sort()
}

export function getAllUpdateIds(): string[] {
  return readAllUpdates().map((u) => u.id)
}

/** Meses con al menos un update, formato YYYY-MM, ordenados del más reciente al más antiguo */
export function getAvailableMonths(): string[] {
  const updates = readAllUpdates()
  const months = new Set<string>()
  updates.forEach((u) => {
    if (u.date && u.date.length >= 7) months.add(u.date.slice(0, 7))
  })
  return [...months].sort((a, b) => b.localeCompare(a))
}

export function filterUpdatesByQuery(updates: Update[], query: string): Update[] {
  const q = query.trim().toLowerCase()
  if (!q) return updates
  return updates.filter((u) => {
    const blob = [
      u.content.es.tldr,
      u.content.en.tldr,
      u.content.es.body,
      u.content.en.body,
      u.module,
    ].join(' ')
    return blob.toLowerCase().includes(q)
  })
}

export function getUpdatesByProduct(
  productId: string,
  filters?: { month?: string }
): Update[] {
  const product = PRODUCTS.find((p) => p.id === productId)
  if (!product) return []
  const modules = product.moduleMapping
  let updates = readAllUpdates().filter((u) => modules.includes(u.module))
  if (filters?.month) {
    const month = filters.month
    updates = updates.filter((u) => u.date.startsWith(month))
  }
  return updates
}
