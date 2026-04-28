import { notFound } from 'next/navigation'
import { getUpdateById, getAllModules } from '@/lib/api'
import { getTranslations, isValidLang } from '@/lib/i18n'
import { ArticleEditor } from '@/components/ui/ArticleEditor'
import type { Lang } from '@/types/update'

interface PageProps {
  params: Promise<{ lang: string; id: string }>
}

export default async function EditArticlePage({ params }: PageProps) {
  const { lang, id } = await params
  if (!isValidLang(lang)) notFound()

  const validLang = lang as Lang
  const update = getUpdateById(id)
  if (!update) notFound()

  const t = getTranslations(validLang)
  const allModules = getAllModules()

  return (
    <div className="container-margin py-12">
      <ArticleEditor
        update={update}
        modules={allModules}
        lang={validLang}
        t={t.admin}
      />
    </div>
  )
}
