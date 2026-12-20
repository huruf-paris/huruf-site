import { MetadataRoute } from 'next'
import { shownAffiches } from '@/data/affiches'
import { hrefOf, listedProducts, type Product } from '@/data/products'
import { SITE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly') => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  })

  const staticPages: MetadataRoute.Sitemap = [
    page('', 1, 'weekly'),
    page('/boutique', 0.9, 'weekly'),
    page('/boutique/lots', 0.8, 'weekly'),
    page('/affiches', 0.9, 'weekly'),
    page('/idees-cadeaux', 0.8, 'weekly'),
    page('/faq', 0.6, 'monthly'),
    page('/a-propos', 0.5, 'monthly'),
    page('/contact', 0.5, 'monthly'),
    page('/sur-mesure', 0.3, 'monthly'),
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
