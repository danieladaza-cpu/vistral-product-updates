export type Lang = 'es' | 'en'

export interface UpdateContent {
  tldr: string
  body: string
}

export interface UpdateDepartments {
  ops: string[]
  rev: string[]
}

export interface UpdateMedia {
  videoUrl: string
  thumbnailUrl: string
}

export interface Update {
  id: string
  date: string
  module: string
  author?: string
  moreInfoUrl?: string
  /** Alias por si el backend envía el link con otro nombre (ej. documentación adicional) */
  documentationUrl?: string
  departments: UpdateDepartments
  media: UpdateMedia
  content: {
    es: UpdateContent
    en: UpdateContent
  }
  attachments?: string[]
}

export interface UpdateFilters {
  module?: string
  department?: string
  /** Mes de lanzamiento en formato YYYY-MM (ej. "2026-02") */
  month?: string
}
