import type { Lang } from '@/types/update'

export const defaultLang: Lang = 'en'
export const langs: Lang[] = ['es', 'en']

const translations = {
  es: {
    site: {
      title: 'Product Updates',
      description:
        'Actualizaciones y novedades de nuestras plataformas de tecnología.',
    },
    nav: {
      home: 'Inicio',
      allUpdates: 'Product Updates',
      backToHome: 'Volver al inicio',
    },
    hero: {
      badge: 'Product Updates',
      titlePre: 'Lo que hemos ',
      titleHighlight: 'construido',
      subtitle:
        'Cada mejora, nueva funcionalidad y lanzamiento de nuestras plataformas de tecnología.',
    },
    filters: {
      all: 'Todos',
      allProducts: 'Todas',
      filterByProduct: 'Plataforma',
      filterByModule: 'Equipo',
      filterByDepartment: 'Departamento',
      filterByMonth: 'Mes',
      clearFilters: 'Limpiar filtros',
      results: 'resultados',
      noResults: 'No hay actualizaciones con los filtros seleccionados.',
      emptyState: 'Próximamente',
      emptyStateDesc: 'Nuevos updates llegarán pronto para esta plataforma.',
      searchPlaceholder: 'Buscar por título o contenido…',
      visitSite: 'Visitar',
    },
    update: {
      readMore: 'Ver detalle',
      backToList: '← Volver',
      tldr: 'Resumen',
      departments: 'Departamentos',
      module: 'Módulo',
      watchVideo: 'Ver video',
      learnMore: 'Saber más',
    },
    badge: {
      ops: 'Ops',
      rev: 'Rev',
    },
    language: {
      switchTo: 'English',
      current: 'Español',
    },
    vistral: {
      moduleLinksTitle: 'Módulos Vistral',
      moduleLinkNewTab: 'se abre en una pestaña nueva',
    },
    admin: {
      title: 'Panel de administración',
      login: 'Iniciar sesión',
      logout: 'Cerrar sesión',
      password: 'Contraseña',
      wrongPassword: 'Contraseña incorrecta',
      editArticle: 'Editar artículo',
      save: 'Guardar cambios',
      saving: 'Guardando...',
      saved: 'Cambios guardados. Se reflejarán en ~1 minuto.',
      cancel: 'Cancelar',
      back: '← Volver al panel',
      titleEs: 'Título (ES)',
      titleEn: 'Título (EN)',
      bodyEs: 'Contenido (ES)',
      bodyEn: 'Contenido (EN)',
      module: 'Equipo / Módulo',
      author: 'Autor',
      date: 'Fecha',
      departmentsOps: 'Departamentos (Ops)',
      departmentsRev: 'Departamentos (Rev)',
      videoUrl: 'URL del vídeo',
      thumbnailUrl: 'URL del thumbnail',
      moreInfoUrl: 'URL de más información',
      actions: 'Acciones',
      edit: 'Editar',
      noArticles: 'No hay artículos',
      errorSaving: 'Error al guardar. Inténtalo de nuevo.',
      attachments: 'Fotos adjuntas',
      uploadPhoto: 'Subir foto',
      uploading: 'Subiendo...',
      deletePhoto: 'Eliminar foto',
    },
  },
  en: {
    site: {
      title: 'Product Updates',
      description:
        'Updates and news from our technology platforms.',
    },
    nav: {
      home: 'Home',
      allUpdates: 'Product Updates',
      backToHome: 'Back to home',
    },
    hero: {
      badge: 'Product Updates',
      titlePre: 'What we\'ve ',
      titleHighlight: 'built',
      subtitle:
        'Every improvement, new feature, and launch across our technology platforms.',
    },
    filters: {
      all: 'All',
      allProducts: 'All',
      filterByProduct: 'Platform',
      filterByModule: 'Team',
      filterByDepartment: 'Department',
      filterByMonth: 'Month',
      clearFilters: 'Clear filters',
      results: 'results',
      noResults: 'No updates match the selected filters.',
      emptyState: 'Coming soon',
      emptyStateDesc: 'New updates for this platform will arrive soon.',
      searchPlaceholder: 'Search by title or content…',
      visitSite: 'Visit',
    },
    update: {
      readMore: 'View detail',
      backToList: '← Back',
      tldr: 'Summary',
      departments: 'Departments',
      module: 'Module',
      watchVideo: 'Watch video',
      learnMore: 'Learn more',
    },
    badge: {
      ops: 'Ops',
      rev: 'Rev',
    },
    language: {
      switchTo: 'Español',
      current: 'English',
    },
    vistral: {
      moduleLinksTitle: 'Vistral modules',
      moduleLinkNewTab: 'opens in a new tab',
    },
    admin: {
      title: 'Admin Panel',
      login: 'Sign in',
      logout: 'Sign out',
      password: 'Password',
      wrongPassword: 'Wrong password',
      editArticle: 'Edit article',
      save: 'Save changes',
      saving: 'Saving...',
      saved: 'Changes saved. They will be live in ~1 minute.',
      cancel: 'Cancel',
      back: '← Back to panel',
      titleEs: 'Title (ES)',
      titleEn: 'Title (EN)',
      bodyEs: 'Content (ES)',
      bodyEn: 'Content (EN)',
      module: 'Team / Module',
      author: 'Author',
      date: 'Date',
      departmentsOps: 'Departments (Ops)',
      departmentsRev: 'Departments (Rev)',
      videoUrl: 'Video URL',
      thumbnailUrl: 'Thumbnail URL',
      moreInfoUrl: 'More info URL',
      actions: 'Actions',
      edit: 'Edit',
      noArticles: 'No articles',
      errorSaving: 'Error saving. Please try again.',
      attachments: 'Attached photos',
      uploadPhoto: 'Upload photo',
      uploading: 'Uploading...',
      deletePhoto: 'Delete photo',
    },
  },
} as const

export type TranslationKey = typeof translations.en
export type FlatTranslations = typeof translations

export function getTranslations(lang: Lang) {
  return translations[lang] ?? translations[defaultLang]
}

export function isValidLang(lang: string): lang is Lang {
  return langs.includes(lang as Lang)
}
