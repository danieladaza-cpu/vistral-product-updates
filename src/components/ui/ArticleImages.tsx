'use client'

import { useState } from 'react'

interface ArticleImagesProps {
  urls: string[]
  lang: 'es' | 'en'
}

export function ArticleImages({ urls, lang }: ArticleImagesProps) {
  const [lightbox, setLightbox] = useState<string | null>(null)

  if (urls.length === 0) return null

  return (
    <>
      <div className="mt-10">
        <h2 className="mb-4 text-xl font-semibold text-[var(--prophero-gray-900)]">
          {lang === 'es' ? 'Imágenes' : 'Images'}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {urls.map((url) => (
            <button
              key={url}
              type="button"
              onClick={() => setLightbox(url)}
              className="overflow-hidden rounded-xl border border-[var(--prophero-gray-200)] transition-shadow hover:shadow-md focus:outline-none"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt=""
                className="aspect-[3/2] w-full object-cover transition-transform duration-300 hover:scale-105"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <div className="relative max-h-[90vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox}
              alt=""
              className="max-h-[90vh] w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
