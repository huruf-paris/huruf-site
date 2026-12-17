/**
 * Formats vendus. Depuis le 04/12/2026 : un seul format, le 30 × 40 cm.
 * (Pour rouvrir un format : l'ajouter ici, dans FORMATS, et donner un prix
 * à chaque produit ; le reste du site (panier, paiement, flux Google) suit.)
 */
export type Format = '30x40'

export interface FormatPrice {
  single: number
  lot3: number
}

/** Teintes de cadre proposées, au même prix. Noyer = teinte par défaut. */
export type Wood = 'noyer' | 'naturel'

/** Filtres de la boutique. */
export type Tag = 'seul' | 'lot' | 'mini' | 'dore' | 'aqua'

/** Films du studio (public/films/<clé>.mp4 et <clé>.webp). */
export type FilmKey = 'accueil' | 'montage' | 'journee' | 'trio' | 'tournante'

export interface Product {
  id: string
  slug: string
  /**
   * Nom long, gardé tel quel pour le paiement Stripe et les mails de commande.
   * Sur le site, on affiche `name` et `subtitle`.
   */
  nameFr: string
  /** Nom court affiché sur le site (cartes, fiche, panier) */
  name: string
  /** Ligne sous le nom (sens du mot ou édition) */
  subtitle: string
  /** Mot arabe : affiché sur les cartes et les fiches des tableaux seuls uniquement */
  nameAr: string
  /** Phonétique */
  transliteration: string
  meaning: string
  /** Texte court de la fiche (repris dans la description Google et les flux) */
  description: string
  /** Petite phrase sous le texte court (couleurs, assortiment). Peut être vide. */
  calligraphyDescription: string
  /** Titre de la page pour Google (unique pour chaque fiche) */
  seoTitle: string
  /** Filtres de la boutique */
  tags: Tag[]
  /** Image des cartes et du panier (rendu du studio en cadre noyer quand il existe) */
  cover: string
  /**
   * Photos actuelles du tableau. La première sert aussi d'image sur la page
   * de paiement Stripe (inchangé).
   */
  images: string[]
  /** Rendus du studio, par teinte de cadre : même décor, seul le bois change */
  gallery?: Partial<Record<Wood, string[]>>
  /** Film du studio montré en 3e position dans la galerie */
  film?: FilmKey
  featured: boolean
  /** true = c'est un pack (duo ou trio) et non un tableau seul */
  isBundle?: boolean
  bundleSize?: 2 | 3
  /** Prix sur demande (n'est plus utilisé) */
  prixSurDemande?: boolean
  /**
   * true = rupture de stock : la fiche reste accessible mais n'apparaît dans
   * aucune liste, et le produit ne peut plus être commandé (fiche, panier,
   * paiement, flux Google et Pinterest suivent).
   * Pour le remettre en vente : supprimer la ligne dans le produit concerné.
   */
  outOfStock?: boolean
  prices: Record<Format, FormatPrice>
}

export const FORMATS: Record<Format, string> = {
  '30x40': '30 × 40 cm',
}

/** Format proposé par défaut (et, pour l'instant, le seul). */
export const DEFAULT_FORMAT: Format = '30x40'

/** Vrai si `value` est un format actuellement vendu (sert à nettoyer d'anciens paniers). */
export const isValidFormat = (value: unknown): value is Format =>
  typeof value === 'string' && Object.prototype.hasOwnProperty.call(FORMATS, value)

/** Rendus du studio : public/images/studio/f (fiche) et s (scènes) */
const st = (k: string) => `/images/studio/${k}.webp`

export const products: Product[] = [
  /* ─────────────────────────── TABLEAUX SEULS ─────────────────────────── */

  {
    id: 'allah-akbar-dore',
    slug: 'allahu-akbar-fond-dore',
    nameFr: 'Allahu Akbar — Édition Dorée',
    name: 'Allahu Akbar',
    subtitle: 'Édition dorée',
    nameAr: 'الله أكبر',
    transliteration: 'Allahu Akbar',
    meaning: 'Dieu est le plus Grand',
    description: 'Allahu Akbar, « Dieu est le plus grand », ouvre chaque prière. Ici sur fond doré.',
    calligraphyDescription: '',
    seoTitle: 'Tableau Allahu Akbar doré, calligraphie arabe',
    tags: ['seul', 'dore'],
    cover: '/images/products/allah-akbar-2.png',
    images: ['/images/products/allah-akbar-2.png'],
    featured: true,
    prices: {
      '30x40': { single: 37.99, lot3: 99.99 },
    },
  },

  {
    id: 'allah-akbar-sombre',
    slug: 'allahu-akbar-fond-sombre',
    nameFr: 'Allahu Akbar — Édition Sombre',
    name: 'Allahu Akbar',
    subtitle: 'Édition sombre',
    nameAr: 'الله أكبر',
    transliteration: 'Allahu Akbar',
    meaning: 'Dieu est le plus Grand',
    description: 'Allahu Akbar, « Dieu est le plus grand », ouvre chaque prière. Ici sur fond sombre.',
    calligraphyDescription: '',
    seoTitle: 'Tableau Allahu Akbar fond sombre, calligraphie arabe',
    tags: ['seul', 'dore'],
    cover: '/images/products/allah-akbar-1.png',
    images: ['/images/products/allah-akbar-1.png'],
    featured: true,
    prices: {
      '30x40': { single: 37.99, lot3: 99.99 },
    },
  },

  {
    id: 'salam',
    slug: 'salam-paix',
    nameFr: 'Salam — Paix',
    name: 'Salam',
    subtitle: 'La paix',
    nameAr: 'سلام',
    transliteration: 'Salam',
    meaning: 'La Paix',
    description:
      "Salam veut dire la paix. C'est aussi le mot que l'on se dit en arrivant : il a sa place dans une entrée.",
    calligraphyDescription: '',
    seoTitle: 'Tableau Salam, la paix en calligraphie arabe',
    tags: ['seul', 'mini'],
    cover: '/images/products/salam-3.png',
    images: [
      '/images/products/salam-3.png',
      '/images/products/salam-1.png',
      '/images/products/salam-2.png',
    ],
    featured: true,
    prices: {
      '30x40': { single: 35.99, lot3: 95.99 },
    },
  },

  {
    id: 'subhanallah',
    slug: 'subhanallah-gloire',
    nameFr: 'Subhanallah',
    name: 'Subhanallah',
    subtitle: 'Gloire à Dieu',
    nameAr: 'سبحان الله',
    transliteration: 'Subhanallah',
    meaning: 'Gloire à Dieu',
    description: 'Subhanallah, « gloire à Dieu », se dit devant ce qui émerveille.',
    calligraphyDescription: '',
    seoTitle: 'Tableau Subhanallah, gloire à Dieu, calligraphie arabe',
    tags: ['seul', 'dore'],
    cover: '/images/products/subhanallah.png',
    images: ['/images/products/subhanallah.png'],
    featured: true,
    prices: {
      '30x40': { single: 34.99, lot3: 92.99 },
    },
  },

  {
    id: 'sabr',
    slug: 'sabr-patience',
    nameFr: 'Sabr — Patience',
    name: 'Sabr',
    subtitle: 'La patience',
    nameAr: 'صبر',
    transliteration: 'Sabr',
    meaning: 'La Patience',
    description:
      "Sabr veut dire la patience. Un mot à garder sous les yeux dans les périodes d'attente, et à offrir à un proche qui traverse un moment difficile.",
    calligraphyDescription: 'Fond blanc et sable, lettres vert profond.',
    seoTitle: 'Tableau Sabr, la patience en calligraphie arabe',
    tags: ['seul', 'mini'],
    cover: st('f/sabr-noyer-3'),
    images: ['/images/products/sabr.png'],
    gallery: {
      noyer: [st('f/sabr-noyer-3'), st('f/sabr-noyer-0'), st('f/sabr-noyer-2')],
      naturel: [
        st('f/sabr-naturel-3'),
        st('f/sabr-naturel-0'),
        st('f/sabr-naturel-2'),
        st('s/sabr-console'),
        st('s/sabr-mur'),
        st('s/sabr-apres'),
      ],
    },
    film: 'montage',
    featured: true,
    prices: {
      '30x40': { single: 35.99, lot3: 95.99 },
    },
  },

  {
    id: 'hubb',
    slug: 'hubb-amour',
    nameFr: 'Hubb — Amour',
    name: 'Hubb',
    subtitle: 'L’amour',
    nameAr: 'حب',
    transliteration: 'Hubb',
    meaning: "L'Amour",
    description:
      "Hubb veut dire l'amour, en deux lettres arabes seulement. Un cadeau pour un mariage, un anniversaire ou une chambre à deux.",
    calligraphyDescription: 'Fond blanc et sable, lettres vert profond.',
    seoTitle: 'Tableau Hubb, l’amour en calligraphie arabe',
    tags: ['seul', 'mini'],
    cover: st('f/hubb-noyer-3'),
    images: ['/images/products/hubb.png'],
    gallery: {
      noyer: [st('f/hubb-noyer-3'), st('f/hubb-noyer-0'), st('f/hubb-noyer-2'), st('s/hubb-lettre')],
      naturel: [
        st('s/hubb-pose'),
        st('s/hubb-angle'),
        st('s/hubb-profil'),
        st('s/hubb-lettre'),
        st('s/hubb-mur'),
        st('s/hubb-sauge'),
        st('s/hubb-terre'),
      ],
    },
    film: 'accueil',
    featured: true,
    prices: {
      '30x40': { single: 34.99, lot3: 92.99 },
    },
  },

  {
    id: 'hulm',
    slug: 'hulm-reve',
    nameFr: 'Hulm — Rêve',
    name: 'Hulm',
    subtitle: 'Le rêve',
    nameAr: 'حلم',
    transliteration: 'Hulm',
    meaning: 'Le Rêve',
    description:
      "Hulm veut dire le rêve, celui de la nuit comme celui qu'on poursuit. Il trouve bien sa place dans une chambre ou un bureau.",
    calligraphyDescription: 'Fond blanc et sable, lettres vert profond.',
    seoTitle: 'Tableau Hulm, le rêve en calligraphie arabe',
    tags: ['seul', 'mini'],
    cover: st('f/hulm-noyer-3'),
    images: ['/images/products/hulm.png'],
    gallery: {
      noyer: [st('f/hulm-noyer-3'), st('f/hulm-noyer-0'), st('f/hulm-noyer-2')],
      naturel: [
        st('f/hulm-naturel-3'),
        st('s/hulm-matin'),
        st('s/hulm-soir'),
        st('s/hulm-chambre'),
        st('s/hulm-mur'),
      ],
    },
    film: 'journee',
    featured: false,
    prices: {
      '30x40': { single: 36.99, lot3: 98.99 },
    },
  },

  {
    id: 'bismillah-aquarelle',
    slug: 'bismillah-aquarelle',
    nameFr: 'Bismillah — Édition Aquarelle',
    name: 'Bismillah',
    subtitle: 'Édition aquarelle',
    nameAr: 'بسم الله',
    transliteration: 'Bismillah',
    meaning: 'Au nom de Dieu',
    description:
      "Bismillah, « au nom de Dieu », se dit avant de commencer chaque chose. Ici dans des tons d'aquarelle.",
    calligraphyDescription: '',
    seoTitle: 'Tableau Bismillah aquarelle, calligraphie arabe',
    tags: ['seul', 'aqua'],
    cover: '/images/products/bismillah-aquarelle-1.webp',
    images: ['/images/products/bismillah-aquarelle-1.webp'],
    featured: true,
    prices: {
      '30x40': { single: 35.99, lot3: 95.99 },
    },
  },

  {
    id: 'bismillah-dore',
    slug: 'bismillah-fond-dore',
    nameFr: 'Bismillah — Édition Dorée',
    name: 'Bismillah',
    subtitle: 'Édition dorée',
    nameAr: 'بسم الله',
    transliteration: 'Bismillah',
    meaning: 'Au nom de Dieu',
    description:
      'Bismillah, « au nom de Dieu », se dit avant de commencer chaque chose. Ici sur fond doré.',
    calligraphyDescription: '',
    seoTitle: 'Tableau Bismillah doré, calligraphie arabe',
    tags: ['seul', 'dore'],
    cover: '/images/products/bismillah-dore-1.webp',
    images: [
      '/images/products/bismillah-dore-1.webp',
      '/images/products/bismillah-dore-2.webp',
    ],
    featured: true,
    prices: {
      '30x40': { single: 35.99, lot3: 95.99 },
    },
  },

  {
    id: 'subhanallah-aquarelle',
    slug: 'subhanallah-aquarelle',
    nameFr: 'Subhanallah — Édition Aquarelle',
    name: 'Subhanallah',
    subtitle: 'Édition aquarelle',
    nameAr: 'سبحان الله',
    transliteration: 'Subhanallah',
    meaning: 'Gloire à Dieu',
    description:
      "Subhanallah, « gloire à Dieu », se dit devant ce qui émerveille. Ici dans des tons d'aquarelle.",
    calligraphyDescription: '',
    seoTitle: 'Tableau Subhanallah aquarelle, calligraphie arabe',
    tags: ['seul', 'aqua'],
    cover: '/images/products/subhanallah-aquarelle-1.webp',
    images: ['/images/products/subhanallah-aquarelle-1.webp'],
    featured: true,
    prices: {
      '30x40': { single: 35.99, lot3: 95.99 },
    },
  },

  /* ─────────────────────────── LOTS ─────────────────────────── */

  {
    id: 'trio-aquarelle',
    slug: 'trio-aquarelle-bismillah-subhanallah-allahuakbar',
    nameFr: 'Trio Aquarelle — Bismillah · Subhanallah · Allahu Akbar',
    name: 'Trio aquarelle',
    subtitle: 'Bismillah, Subhanallah, Allahu Akbar',
    nameAr: 'بسم الله · سبحان الله · الله أكبر',
    transliteration: 'Bismillah · Subhanallah · Allahu Akbar',
    meaning: 'Au nom de Dieu · Gloire à Dieu · Dieu est le plus Grand',
    description:
      "Trois tableaux assortis dans des tons d'aquarelle : Bismillah (« au nom de Dieu »), Subhanallah (« gloire à Dieu ») et Allahu Akbar (« Dieu est le plus grand »).",
    calligraphyDescription: '',
    seoTitle: 'Trio aquarelle Bismillah, Subhanallah, Allahu Akbar',
    tags: ['lot', 'aqua'],
    cover: '/images/products/trio-aquarelle-1.webp',
    images: ['/images/products/trio-aquarelle-1.webp'],
    featured: true,
    isBundle: true,
    bundleSize: 3,
    prices: {
      '30x40': { single: 89.99, lot3: 89.99 },
    },
  },

  {
    id: 'duo-bismillah',
    slug: 'duo-bismillah-subhanallah',
    nameFr: 'Duo Bismillah · Subhanallah',
    name: 'Duo Bismillah · Subhanallah',
    subtitle: 'Au nom de Dieu, gloire à Dieu',
    nameAr: 'بسم الله · سبحان الله',
    transliteration: 'Bismillah · Subhanallah',
    meaning: 'Au nom de Dieu · Gloire à Dieu',
    description:
      'Deux tableaux assortis : Bismillah, « au nom de Dieu », et Subhanallah, « gloire à Dieu ».',
    calligraphyDescription: 'Les deux tableaux ont le même format.',
    seoTitle: 'Duo Bismillah et Subhanallah, 2 tableaux encadrés',
    tags: ['lot', 'dore'],
    cover: '/images/products/duo-bismi-2.png',
    images: [
      '/images/products/duo-bismi-2.png',
      '/images/products/duo-bismi-3.png',
      '/images/products/duo-bismi-1.png',
    ],
    featured: true,
    isBundle: true,
    bundleSize: 2,
    prices: {
      '30x40': { single: 64.99, lot3: 64.99 },
    },
  },

  {
    id: 'trio-chukr-sabr-hubb',
    slug: 'trio-chukr-sabr-hubb',
    nameFr: 'Trio Chukr · Sabr · Hubb',
    name: 'Trio Chukr · Sabr · Hubb',
    subtitle: 'Gratitude, patience, amour',
    nameAr: 'شكر · صبر · حب',
    transliteration: 'Chukr · Sabr · Hubb',
    meaning: 'Gratitude · Patience · Amour',
    description:
      "Trois mots pour une maison : la gratitude (Chukr), la patience (Sabr) et l'amour (Hubb). À disposer en ligne ou en triangle sur un mur.",
    calligraphyDescription: 'Les trois tableaux ont le même format et les mêmes couleurs.',
    seoTitle: 'Trio Chukr, Sabr, Hubb : 3 tableaux calligraphie arabe',
    tags: ['lot', 'mini'],
    cover: st('f/trio-noyer-0'),
    images: [
      '/images/products/trio-chukr-1.png',
      '/images/products/trio-chukr-2.png',
    ],
    gallery: {
      noyer: [st('f/trio-noyer-0')],
      naturel: [st('s/trio-ligne'), st('s/trio-triangle'), st('s/trio-tablette')],
    },
    film: 'trio',
    featured: true,
    isBundle: true,
    bundleSize: 3,
    prices: {
      '30x40': { single: 89.99, lot3: 89.99 },
    },
  },

  {
    id: 'trio-bismillah',
    slug: 'trio-bismillah-subhanallah-allahuakbar',
    nameFr: 'Trio Bismillah · Subhanallah · Allahu Akbar',
    name: 'Trio Bismillah · Subhanallah · Allahu Akbar',
    subtitle: 'Édition dorée',
    nameAr: 'بسم الله · سبحان الله · الله أكبر',
    transliteration: 'Bismillah · Subhanallah · Allahu Akbar',
    meaning: 'Au nom de Dieu · Gloire à Dieu · Dieu est le plus Grand',
    description:
      'Trois tableaux assortis sur fond doré : Bismillah (« au nom de Dieu »), Subhanallah (« gloire à Dieu ») et Allahu Akbar (« Dieu est le plus grand »).',
    calligraphyDescription: '',
    seoTitle: 'Trio Bismillah, Subhanallah, Allahu Akbar doré',
    tags: ['lot', 'dore'],
    cover: '/images/products/trio-bismi.png',
    images: ['/images/products/trio-bismi.png'],
    featured: false,
    isBundle: true,
    bundleSize: 3,
    prices: {
      '30x40': { single: 89.99, lot3: 89.99 },
    },
  },

  {
    id: 'trio-sabr-chukr-tawakkul',
    slug: 'trio-sabr-chukr-tawakkul',
    nameFr: 'Trio Sabr · Chukr · Tawakkul',
    name: 'Trio Sabr · Chukr · Tawakkul',
    subtitle: 'Patience, gratitude, confiance en Dieu',
    nameAr: 'صبر · شكر · توكل',
    transliteration: 'Sabr · Chukr · Tawakkul',
    meaning: 'Patience · Gratitude · Confiance en Dieu',
    description:
      'Trois mots : la patience (Sabr), la gratitude (Chukr) et la confiance en Dieu (Tawakkul). Ce trio est épuisé pour le moment.',
    calligraphyDescription: 'Les trois tableaux ont le même fond, inspiré des tapis persans.',
    seoTitle: 'Trio Sabr, Chukr, Tawakkul, calligraphie arabe',
    tags: ['lot'],
    cover: '/images/products/trio-sabr-chukr-tawakkul-1.webp',
    images: [
      '/images/products/trio-sabr-chukr-tawakkul-1.webp',
      '/images/products/trio-sabr-chukr-tawakkul-2.webp',
    ],
    featured: false,
    isBundle: true,
    bundleSize: 3,
    outOfStock: true,
    prices: {
      '30x40': { single: 89.99, lot3: 89.99 },
    },
  },
]

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug)

/** Prix d'un tableau (ou d'un lot) dans le format vendu. */
export const priceOf = (p: Product) => p.prices[DEFAULT_FORMAT].single

/**
 * Ordre d'affichage dans la boutique. Les produits en rupture de stock
 * n'apparaissent dans aucune liste (leur fiche reste accessible).
 */
const SHOP_ORDER = [
  'sabr',
  'hubb',
  'hulm',
  'trio-chukr-sabr-hubb',
  'salam',
  'bismillah-dore',
  'allah-akbar-dore',
  'subhanallah-aquarelle',
  'bismillah-aquarelle',
  'subhanallah',
  'allah-akbar-sombre',
  'duo-bismillah',
  'trio-bismillah',
  'trio-aquarelle',
]

export const listedProducts = (): Product[] =>
  SHOP_ORDER.map((id) => products.find((p) => p.id === id)).filter(
    (p): p is Product => !!p && !p.outOfStock
  )

/** Les 4 tableaux de l'accueil (ceux qui ont des rendus du studio). */
const HOME_ORDER = ['sabr', 'hubb', 'hulm', 'trio-chukr-sabr-hubb']
export const homeProducts = (): Product[] =>
  HOME_ORDER.map((id) => products.find((p) => p.id === id)).filter(
    (p): p is Product => !!p && !p.outOfStock
  )

/** Prix le plus bas affiché (« dès 34,99 € »). */
export const lowestPrice = () => Math.min(...listedProducts().map(priceOf))

/** Les anciennes photos (pas du studio) ne sont jamais recadrées sur la fiche. */
export const isLegacyImage = (src: string) => src.startsWith('/images/products/')

/** Photos de la fiche pour une teinte de cadre. */
export function galleryOf(p: Product, wood: Wood): string[] {
  return p.gallery?.[wood] ?? p.gallery?.naturel ?? p.images
}

/** Vrai si les photos montrent vraiment ce cadre-là. */
export const showsWood = (p: Product, wood: Wood) => Boolean(p.gallery?.[wood])

const STYLE_TAGS: Tag[] = ['mini', 'dore', 'aqua']
export const styleOf = (p: Product) => p.tags.find((t) => STYLE_TAGS.includes(t))

/** « Complétez votre mur » : les lots (pour un tableau seul), puis le même style. */
export function relatedProducts(p: Product, max = 4): Product[] {
  const list = listedProducts().filter((x) => x.id !== p.id)
  const lots = p.isBundle ? [] : list.filter((x) => x.isBundle)
  const style = styleOf(p)
  const same = style ? list.filter((x) => styleOf(x) === style) : list.filter((x) => x.isBundle)
  return [...lots, ...same].filter((x, i, a) => a.indexOf(x) === i).slice(0, max)
}
