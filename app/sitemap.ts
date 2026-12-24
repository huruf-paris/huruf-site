import { MetadataRoute } from 'next'
import { shownAffiches } from '@/data/affiches'
import { GUIDES } from '@/data/cadeaux'
import { CALENDAR } from '@/data/calendrier'
import { readyIdeas } from '@/data/ideas'
import { hrefOf, listedProducts, type Product } from '@/data/products'
import { SITE_URL } from '@/lib/seo'

/**
 * Le jour du dernier vrai changement de chaque page : texte, photos, liens, données pour Google.
 * Google n'utilise ces dates que si elles sont exactes (developers.google.com, « Build and submit a sitemap », lu le
 * 24/12/2026). Donc jamais la date du jour partout : à la mise en ligne, changer seulement les pages modifiées.
 */
const CHANGED: Record<string, string> = {
  '': '2026-12-22',
  '/calendrier-ramadan': '2026-12-24',
  '/mentions-legales': '2026-12-22',
}
/** Toutes les autres pages datent de la nouvelle boutique */
const SHOP_ONLINE = '2026-12-20'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly') => ({
    url: `${SITE_URL}${path}`,
    lastModified: CHANGED[path] ?? SHOP_ONLINE,
    changeFrequency,
    priority,
  })

  const staticPages: MetadataRoute.Sitemap = [
    page('', 1, 'weekly'),
    page('/boutique', 0.9, 'weekly'),
    page('/boutique/lots', 0.8, 'weekly'),
    page('/affiches', 0.9, 'weekly'),
    page('/idees-cadeaux', 0.8, 'weekly'),
    ...readyIdeas(now.getTime()).filter((i) => GUIDES[i.id]).map((i) => page(`/idees-cadeaux/${i.id}`, 0.8, 'monthly')),
    {
      ...page(CALENDAR.path, 0.9, 'weekly'),
      images: [CALENDAR.colored, CALENDAR.blank, CALENDAR.list].map((src) => `${SITE_URL}${src}`),
    },
    page('/decoration-ramadan', 0.9, 'weekly'),
    page('/faq', 0.6, 'monthly'),
    page('/a-propos', 0.5, 'monthly'),
    page('/contact', 0.5, 'monthly'),
    page('/sur-mesure', 0.6, 'monthly'),
    page('/mentions-legales', 0.3, 'yearly'),
    page('/cgv', 0.3, 'yearly'),
  ]

  // Une fiche, avec ses photos : Google Images les trouve plus vite
  const sheet = (p: Product) => ({
    ...page(hrefOf(p), 0.85, 'monthly'),
    images: [...new Set([p.cover, ...p.images])].map((src) => `${SITE_URL}${src}`),
  })

  // Les produits en rupture de stock ne sont pas listés (leur fiche reste accessible)
  const productPages: MetadataRoute.Sitemap = [...listedProducts(), ...shownAffiches()].map(sheet)

  return [...staticPages, ...productPages]
}
