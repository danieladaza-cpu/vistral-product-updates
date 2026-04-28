import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateStr: string, lang: 'es' | 'en'): string {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getDrivePreviewUrl(url: string): string {
  return url.replace('/view?usp=sharing', '/preview').replace('/view', '/preview')
}

export function getDriveThumbnailUrl(url: string): string {
  const match = url.match(/\/d\/([^/]+)\//)
  if (match?.[1]) {
    return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w800`
  }
  return url
}
