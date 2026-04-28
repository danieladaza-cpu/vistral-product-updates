'use client'

import { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'
import { Save, X, Plus, Trash2, Upload, ImageIcon } from 'lucide-react'
import type { Update, Lang } from '@/types/update'

const MDEditor = dynamic(() => import('@uiw/react-md-editor'), { ssr: false })

interface AdminTranslations {
  editArticle: string
  save: string
  saving: string
  saved: string
  cancel: string
  back: string
  titleEs: string
  titleEn: string
  bodyEs: string
  bodyEn: string
  module: string
  author: string
  date: string
  departmentsOps: string
  departmentsRev: string
  videoUrl: string
  thumbnailUrl: string
  moreInfoUrl: string
  errorSaving: string
  attachments: string
  uploadPhoto: string
  uploading: string
  deletePhoto: string
}

interface ArticleEditorProps {
  update: Update
  modules: string[]
  lang: Lang
  t: AdminTranslations
}

type ContentTab = 'es' | 'en'

export function ArticleEditor({ update, modules, lang, t }: ArticleEditorProps) {
  const [form, setForm] = useState({
    tldrEs: update.content.es.tldr,
    tldrEn: update.content.en.tldr,
    bodyEs: update.content.es.body,
    bodyEn: update.content.en.body,
    module: update.module,
    author: update.author ?? '',
    date: update.date,
    depsOps: update.departments.ops,
    depsRev: update.departments.rev,
    videoUrl: update.media.videoUrl,
    thumbnailUrl: update.media.thumbnailUrl,
    moreInfoUrl: update.moreInfoUrl ?? '',
  })

  const [attachments, setAttachments] = useState<string[]>(update.attachments ?? [])
  const [uploading, setUploading] = useState(false)
  const [activeTab, setActiveTab] = useState<ContentTab>('es')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [newDeptOps, setNewDeptOps] = useState('')
  const [newDeptRev, setNewDeptRev] = useState('')

  const updateField = useCallback(<K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }, [])

  function addDept(field: 'depsOps' | 'depsRev', value: string) {
    const trimmed = value.trim()
    if (!trimmed) return
    setForm((prev) => ({
      ...prev,
      [field]: [...prev[field], trimmed],
    }))
    if (field === 'depsOps') setNewDeptOps('')
    else setNewDeptRev('')
  }

  function removeDept(field: 'depsOps' | 'depsRev', index: number) {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }))
  }

  async function handleUploadPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const res = await fetch(`/api/uploads?filename=${encodeURIComponent(file.name)}`, {
        method: 'POST',
        body: file,
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.details || data?.error || res.statusText)
      }
      const { url } = (await res.json()) as { url: string }
      setAttachments((prev) => [...prev, url])
    } catch (err) {
      const msg = err instanceof Error && err.message ? `${t.errorSaving} (${err.message})` : t.errorSaving
      setMessage({ type: 'error', text: msg })
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  async function handleDeletePhoto(url: string) {
    try {
      await fetch('/api/uploads', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      setAttachments((prev) => prev.filter((u) => u !== url))
    } catch {
      setMessage({ type: 'error', text: t.errorSaving })
    }
  }

  async function handleSave() {
    setSaving(true)
    setMessage(null)

    const payload: Update = {
      id: update.id,
      date: form.date,
      module: form.module,
      author: form.author || undefined,
      moreInfoUrl: form.moreInfoUrl || undefined,
      departments: {
        ops: form.depsOps,
        rev: form.depsRev,
      },
      media: {
        videoUrl: form.videoUrl,
        thumbnailUrl: form.thumbnailUrl,
      },
      content: {
        es: { tldr: form.tldrEs, body: form.bodyEs },
        en: { tldr: form.tldrEn, body: form.bodyEn },
      },
      attachments: attachments.length > 0 ? attachments : undefined,
    }

    try {
      const res = await fetch(`/api/updates/${update.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        const detail = data?.details || data?.error || res.statusText
        throw new Error(detail)
      }
      setMessage({ type: 'success', text: t.saved })
    } catch (err) {
      const msg = err instanceof Error && err.message ? `${t.errorSaving} (${err.message})` : t.errorSaving
      setMessage({ type: 'error', text: msg })
    } finally {
      setSaving(false)
    }
  }

  const inputClass =
    'w-full rounded-lg border border-[var(--prophero-border)] bg-[var(--prophero-surface)] px-3 py-2 text-sm text-[var(--prophero-text-primary)] outline-none transition-colors focus:border-[var(--brand-blue)] focus:ring-2 focus:ring-[var(--brand-blue)]/20'

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <Link
            href={`/${lang}/admin`}
            className="mb-2 inline-block text-sm font-medium text-[var(--prophero-blue-600)] hover:text-[var(--prophero-blue-800)] transition-colors"
          >
            {t.back}
          </Link>
          <h1 className="text-2xl font-bold text-[var(--prophero-gray-900)]">
            {t.editArticle}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={`/${lang}/admin`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--prophero-gray-300)] px-4 py-2 text-sm font-medium text-[var(--prophero-gray-700)] transition-colors hover:bg-[var(--prophero-gray-50)]"
          >
            <X className="h-4 w-4" />
            {t.cancel}
          </Link>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--prophero-blue-600)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--prophero-blue-700)] disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? t.saving : t.save}
          </button>
        </div>
      </div>

      {/* Status message */}
      {message && (
        <div
          className={`mb-6 rounded-lg px-4 py-3 text-sm font-medium ${
            message.type === 'success'
              ? 'bg-[rgba(40,200,64,0.08)] text-[#70e080] border border-[rgba(40,200,64,0.2)]'
              : 'bg-[rgba(255,95,87,0.08)] text-[#ff9590] border border-[rgba(255,95,87,0.2)]'
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="space-y-8">
        {/* Basic fields */}
        <section className="rounded-xl border border-[var(--prophero-border)] p-6">
          <h2 className="mb-4 text-lg font-semibold text-[var(--prophero-gray-900)]">
            {lang === 'es' ? 'Información general' : 'General information'}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[var(--prophero-gray-700)]">
                {t.date}
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => updateField('date', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[var(--prophero-gray-700)]">
                {t.module}
              </label>
              <input
                type="text"
                list="modules-list"
                value={form.module}
                onChange={(e) => updateField('module', e.target.value)}
                className={inputClass}
              />
              <datalist id="modules-list">
                {modules.map((m) => (
                  <option key={m} value={m} />
                ))}
              </datalist>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[var(--prophero-gray-700)]">
                {t.author}
              </label>
              <input
                type="text"
                value={form.author}
                onChange={(e) => updateField('author', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[var(--prophero-gray-700)]">
                {t.moreInfoUrl}
              </label>
              <input
                type="url"
                value={form.moreInfoUrl}
                onChange={(e) => updateField('moreInfoUrl', e.target.value)}
                className={inputClass}
                placeholder="https://..."
              />
            </div>
          </div>
        </section>

        {/* Media */}
        <section className="rounded-xl border border-[var(--prophero-border)] p-6">
          <h2 className="mb-4 text-lg font-semibold text-[var(--prophero-gray-900)]">Media</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[var(--prophero-gray-700)]">
                {t.videoUrl}
              </label>
              <input
                type="url"
                value={form.videoUrl}
                onChange={(e) => updateField('videoUrl', e.target.value)}
                className={inputClass}
                placeholder="https://drive.google.com/..."
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[var(--prophero-gray-700)]">
                {t.thumbnailUrl}
              </label>
              <input
                type="url"
                value={form.thumbnailUrl}
                onChange={(e) => updateField('thumbnailUrl', e.target.value)}
                className={inputClass}
                placeholder="https://drive.google.com/..."
              />
            </div>
          </div>
        </section>

        {/* Departments */}
        <section className="rounded-xl border border-[var(--prophero-border)] p-6">
          <h2 className="mb-4 text-lg font-semibold text-[var(--prophero-gray-900)]">
            {lang === 'es' ? 'Departamentos' : 'Departments'}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Ops */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--prophero-gray-700)]">
                {t.departmentsOps}
              </label>
              <div className="mb-2 flex flex-wrap gap-2">
                {form.depsOps.map((dept, i) => (
                  <span
                    key={`${dept}-${i}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--prophero-gray-100)] px-3 py-1 text-sm text-[var(--prophero-gray-700)]"
                  >
                    {dept}
                    <button
                      type="button"
                      onClick={() => removeDept('depsOps', i)}
                      className="ml-0.5 text-[var(--prophero-gray-400)] hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newDeptOps}
                  onChange={(e) => setNewDeptOps(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      addDept('depsOps', newDeptOps)
                    }
                  }}
                  className={inputClass}
                  placeholder={lang === 'es' ? 'Añadir departamento...' : 'Add department...'}
                />
                <button
                  type="button"
                  onClick={() => addDept('depsOps', newDeptOps)}
                  className="shrink-0 rounded-lg border border-[var(--prophero-gray-300)] px-3 py-2 text-[var(--prophero-gray-600)] hover:bg-[var(--prophero-gray-50)] transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Rev */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--prophero-gray-700)]">
                {t.departmentsRev}
              </label>
              <div className="mb-2 flex flex-wrap gap-2">
                {form.depsRev.map((dept, i) => (
                  <span
                    key={`${dept}-${i}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--prophero-gray-100)] px-3 py-1 text-sm text-[var(--prophero-gray-700)]"
                  >
                    {dept}
                    <button
                      type="button"
                      onClick={() => removeDept('depsRev', i)}
                      className="ml-0.5 text-[var(--prophero-gray-400)] hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newDeptRev}
                  onChange={(e) => setNewDeptRev(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      addDept('depsRev', newDeptRev)
                    }
                  }}
                  className={inputClass}
                  placeholder={lang === 'es' ? 'Añadir departamento...' : 'Add department...'}
                />
                <button
                  type="button"
                  onClick={() => addDept('depsRev', newDeptRev)}
                  className="shrink-0 rounded-lg border border-[var(--prophero-gray-300)] px-3 py-2 text-[var(--prophero-gray-600)] hover:bg-[var(--prophero-gray-50)] transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Content (tabs ES/EN) */}
        <section className="rounded-xl border border-[var(--prophero-border)] p-6">
          <div className="mb-4 flex items-center gap-4">
            <h2 className="text-lg font-semibold text-[var(--prophero-gray-900)]">
              {lang === 'es' ? 'Contenido' : 'Content'}
            </h2>
            <div className="flex rounded-lg border border-[var(--prophero-border)] overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveTab('es')}
                className={`px-4 py-1.5 text-sm font-medium transition-colors ${
                  activeTab === 'es'
                    ? 'bg-[var(--prophero-blue-600)] text-white'
                    : 'text-[var(--prophero-gray-600)] hover:bg-[var(--prophero-gray-50)]'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('en')}
                className={`px-4 py-1.5 text-sm font-medium transition-colors ${
                  activeTab === 'en'
                    ? 'bg-[var(--prophero-blue-600)] text-white'
                    : 'text-[var(--prophero-gray-600)] hover:bg-[var(--prophero-gray-50)]'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {activeTab === 'es' ? (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[var(--prophero-gray-700)]">
                  {t.titleEs}
                </label>
                <input
                  type="text"
                  value={form.tldrEs}
                  onChange={(e) => updateField('tldrEs', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div data-color-mode="dark">
                <label className="mb-1.5 block text-sm font-medium text-[var(--prophero-gray-700)]">
                  {t.bodyEs}
                </label>
                <MDEditor
                  value={form.bodyEs}
                  onChange={(val) => updateField('bodyEs', val ?? '')}
                  height={400}
                  preview="live"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[var(--prophero-gray-700)]">
                  {t.titleEn}
                </label>
                <input
                  type="text"
                  value={form.tldrEn}
                  onChange={(e) => updateField('tldrEn', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div data-color-mode="dark">
                <label className="mb-1.5 block text-sm font-medium text-[var(--prophero-gray-700)]">
                  {t.bodyEn}
                </label>
                <MDEditor
                  value={form.bodyEn}
                  onChange={(val) => updateField('bodyEn', val ?? '')}
                  height={400}
                  preview="live"
                />
              </div>
            </div>
          )}
        </section>
        {/* Attachments */}
        <section className="rounded-xl border border-[var(--prophero-border)] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[var(--prophero-gray-900)]">
              {t.attachments}
            </h2>
            <label
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--prophero-gray-300)] px-3 py-2 text-sm font-medium text-[var(--prophero-gray-700)] transition-colors hover:border-[var(--prophero-blue-400)] hover:text-[var(--prophero-blue-600)] ${uploading ? 'opacity-50 pointer-events-none' : ''}`}
            >
              <Upload className="h-4 w-4" />
              {uploading ? t.uploading : t.uploadPhoto}
              <input
                type="file"
                accept="image/*"
                onChange={handleUploadPhoto}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>

          {attachments.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--prophero-gray-300)] py-12 text-[var(--prophero-gray-400)]">
              <ImageIcon className="mb-2 h-10 w-10" />
              <p className="text-sm">{lang === 'es' ? 'Sin fotos adjuntas' : 'No attached photos'}</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {attachments.map((url) => (
                <div key={url} className="group relative overflow-hidden rounded-lg border border-[var(--prophero-border)]">
                  <Image
                    src={url}
                    alt=""
                    width={400}
                    height={300}
                    className="aspect-[4/3] w-full object-cover"
                    unoptimized
                  />
                  <button
                    type="button"
                    onClick={() => handleDeletePhoto(url)}
                    className="absolute top-2 right-2 rounded-full bg-red-600 p-1.5 text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100"
                    title={t.deletePhoto}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Sticky save bar */}
      <div className="sticky bottom-0 mt-8 flex items-center justify-end gap-3 border-t border-[var(--prophero-border)] bg-[var(--prophero-bg)] py-4">
        <Link
          href={`/${lang}/admin`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--prophero-gray-300)] px-4 py-2 text-sm font-medium text-[var(--prophero-gray-700)] transition-colors hover:bg-[var(--prophero-gray-50)]"
        >
          <X className="h-4 w-4" />
          {t.cancel}
        </Link>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--prophero-blue-600)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--prophero-blue-700)] disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? t.saving : t.save}
        </button>
      </div>
    </div>
  )
}
