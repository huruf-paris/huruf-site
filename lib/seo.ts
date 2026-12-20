import type { Metadata } from 'next'

export const SITE_URL = 'https://www.huruf-paris.fr'
export const SITE_NAME = 'Hurûf Paris'
export const DEFAULT_OG_IMAGE = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'Trois tableaux de calligraphie arabe encadrés Hurûf : Sabr, Hubb et Hulm' }

/**
 * Métadonnées d'une page : titre, description, adresse canonique et image de
 * partage (la même image sur toutes les pages, sauf si on en donne une).
 */
export function pageMeta(opts: {
  title: string
  description: string
  path: string
  image?: { url: string; width: number; height: number; alt: string }
  absoluteTitle?: boolean
}): Metadata {
  const image = opts.image ?? DEFAULT_OG_IMAGE
  const shareTitle = opts.absoluteTitle ? opts.title : `${opts.title} | ${SITE_NAME}`
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      title: shareTitle,
      description: opts.description,
      url: `${SITE_URL}${opts.path}`,
      siteName: SITE_NAME,
      locale: 'fr_FR',
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description: opts.description,
      images: [image.url],
    },
  }
}

/** Le fil d'Ariane lu par Google : « Accueil > Idées cadeaux > Mariage » (developers.google.com, « breadcrumb », lu le 20/12/2026) */
export const trail = (...steps: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Accueil', path: '' }, ...steps].map((x, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: x.name,
    item: `${SITE_URL}${x.path}`,
  })),
})
