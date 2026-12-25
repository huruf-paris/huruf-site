import { MetadataRoute } from 'next'
import { shownAffiches } from '@/data/affiches'
import { GUIDES } from '@/data/cadeaux'
import { ALPHABET } from '@/data/alphabet'
import { CALENDAR } from '@/data/calendrier'
import { CALLI, sabr, second, STYLES } from '@/data/calligraphie'
import { readyIdeas } from '@/data/ideas'
import { PIECES } from '@/data/pieces'
import { fichiers, RAMADAN, villePath } from '@/data/ramadan'
import { VILLES } from '@/data/ramadan-villes'
import { hrefOf, listedProducts, type Product } from '@/data/products'
import { SITE_URL } from '@/lib/seo'

/**
 * Le jour du dernier vrai changement de chaque page : texte, photos, liens, données pour Google.
 * Google n'utilise ces dates que si elles sont exactes (developers.google.com, « Build and submit a sitemap », lu le
 * 24/12/2026). Donc jamais la date du jour partout : à la mise en ligne, changer seulement les pages modifiées.
 */
/** Les pages par pièce, le Ramadan ville par ville, le calendrier, le cadeau de l'Aïd, la crémaillère, la déco, les trios : mettre ici le jour de la mise en ligne */
const ROOMS_ONLINE = '2026-12-24'
/** Les dernières nuits du Ramadan, l'Aïd, et les pages qui y mènent ; les idées cadeaux revues : mettre ici le jour de la mise en ligne */
const NIGHTS_ONLINE = '2026-12-26'
const CHANGED: Record<string, string> = {
  '': NIGHTS_ONLINE,
  '/boutique': ROOMS_ONLINE,
  '/boutique/lots': ROOMS_ONLINE,
  '/affiches': ROOMS_ONLINE,
  '/idees-cadeaux': NIGHTS_ONLINE,
  '/calendrier-ramadan': ROOMS_ONLINE,
  '/decoration-ramadan': NIGHTS_ONLINE,
  ...Object.fromEntries(Object.keys(GUIDES).map((id) => [`/idees-cadeaux/${id}`, NIGHTS_ONLINE])),
  '/mentions-legales': ROOMS_ONLINE,
  [RAMADAN.path]: NIGHTS_ONLINE,
  '/nuit-du-destin': NIGHTS_ONLINE,
  '/aid-moubarak': NIGHTS_ONLINE,
  '/ayat-al-kursi': ROOMS_ONLINE,
  [CALLI]: ROOMS_ONLINE,
  [ALPHABET]: ROOMS_ONLINE,
  ...Object.fromEntries(['ayat-al-kursi', 'duo-kursi-hasbunallah', 'trio-versets', 'ar-rahman', 'ahlan-wa-sahlan', 'ramadan', 'grenade', 'waw'].map((s) => [`/affiches/${s}`, ROOMS_ONLINE])),
  '/affiches/ayat-al-kursi': NIGHTS_ONLINE,
  ...Object.fromEntries(VILLES.map((v) => [villePath(v), NIGHTS_ONLINE])),
  ...Object.fromEntries(PIECES.map((r) => [r.path, ROOMS_ONLINE])),
  '/tableau-salon': NIGHTS_ONLINE,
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
    page(RAMADAN.path, 0.9, 'weekly'),
    {
      ...page('/nuit-du-destin', 0.9, 'weekly'),
      images: [`${SITE_URL}/images/nuit-du-destin/nuit-du-destin-${RAMADAN.year}.webp`],
    },
    {
      ...page('/aid-moubarak', 0.9, 'weekly'),
      images: ['soleil', 'mosaique', 'nuit', 'tissus'].map((n) => `${SITE_URL}/images/aid-moubarak/carte-aid-moubarak-${n}.webp`),
    },
    {
      ...page('/ayat-al-kursi', 0.8, 'monthly'),
      images: ['ayat-al-kursi-arabe', 'ayat-al-kursi-phonetique-francais', 'ayat-al-kursi-telephone'].map((n) => `${SITE_URL}/images/ayat-al-kursi/${n}.webp`),
    },
    {
      ...page(CALLI, 0.8, 'monthly'),
      images: STYLES.flatMap((s) => [`${SITE_URL}${sabr(s)}.webp`, `${SITE_URL}${second(s)}.webp`]),
    },
    {
      ...page(ALPHABET, 0.8, 'monthly'),
      images: ['a-imprimer', 'a-colorier', 'quatre-formes'].map((n) => `${SITE_URL}/images/alphabet-arabe/alphabet-arabe-${n}.webp`),
    },
    ...VILLES.map((v) => ({ ...page(villePath(v), 0.8, 'weekly'), images: [`${SITE_URL}${fichiers(v.slug, v.defaut).vue}`] })),
    ...PIECES.map((r) => ({ ...page(r.path, 0.9, 'monthly'), images: [`${SITE_URL}${r.image.src}`] })),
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
