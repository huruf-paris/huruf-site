import { parisDay } from '@/lib/dates'

/**
 * Formats vendus, en centimètres. Les tableaux encadrés : un seul, le 30 × 40 cm (depuis le 04/12/2026).
 * Les affiches sans cadre (data/affiches.ts) : les cinq autres, pas de 30 × 40, trop proche du 30 × 42.
 * Un produit se vend dans les formats où il a un prix (`prices`, voir `formatsOf`) ; le panier, le paiement et
 * le flux Google suivent.
 */
export type Format = '21x30' | '30x40' | '30x42' | '40x50' | '50x70' | '61x91'

export interface FormatPrice {
  single: number
  /**
   * Prix encore en vigueur jusqu'à ce jour compris ; ensuite, c'est `single`. Sert à baisser un prix
   * sans fausser le prix barré d'une offre : il doit être celui pratiqué les 30 jours d'avant.
   */
  until?: { day: string; price: number }
}

/** Teintes de cadre proposées, au même prix. Noyer = teinte par défaut. */
export type Wood = 'noyer' | 'naturel'

/** Filtres de la boutique. */
export type Tag = 'seul' | 'lot' | 'mini' | 'peche' | 'aqua'

/** Films du studio (public/films/<clé>.mp4 et <clé>.webp). */
export type FilmKey = 'accueil' | 'montage' | 'journee' | 'trio' | 'tournante'

/** Ce qu'une affiche sans cadre a en plus (data/affiches.ts) */
export interface PosterInfo {
  family: 'mots' | 'versets' | 'verger'
  /** Image qui n'est pas entièrement dessinée par nous : la fiche dit d'où elle vient (data/affiches.ts, ORIGINS) */
  origin?: 'fruits' | 'tissus'
  /** Titre de l'explication, sur la fiche */
  look: string
  /** Ce que raconte le dessin, en deux ou trois phrases */
  idea: string
  /** « Pourquoi ce mot ? » : ce qu'il dit à la personne qui l'accroche. Aucune promesse (protection, chance, baraka) */
  why: string
  /** « Pourquoi Makkah ? », quand « ce mot », « ce verset » ou « ce fruit » ne va pas */
  topic?: string
  /** Ce qui est écrit sur l'affiche, en français, avec sa source */
  says?: { q: string; from: string }[]
  /** Une page du site qui en dit plus : [adresse, texte du lien] */
  guide?: [string, string]
}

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
  /**
   * L'émotion avant l'objet. Rien qui promette un effet (protection, chance, baraka) : seulement la situation,
   * le mot, la personne, la pièce.
   */
  /** Ligne sous le nom, sur la fiche : le sens et le moment, un seul rang sur téléphone (50 caractères au plus). À défaut : `subtitle` */
  hook?: string
  /** Le problème, dit par la personne qui regarde : accueil (« Une phrase vous parle ? ») et fiche. Jamais entre guillemets : ce n'est pas un avis */
  say: string
  /** Le moment où on le vit, en une ou deux phrases */
  scene: string
  /** La réponse : le mot, au bon endroit */
  answer: string
  /** La photo de ce moment, quand le tableau en a une autre que celle de la carte. Sans elle, le texte seul. */
  sceneImg?: string | Record<Wood, string>
  /** « À offrir » : à qui, pour quoi */
  gift?: string
  /** « Sa place » : la pièce, la place à prévoir au mur */
  place?: string
  /** Moments de l'année qui donnent une raison de commander maintenant (data/moments.ts) */
  moments?: string[]
  /** Titre de la page pour Google (unique pour chaque fiche) */
  seoTitle: string
  /** Filtres de la boutique */
  tags: Tag[]
  /**
   * Image des cartes et du panier : une photo du tableau (public/images/products), jamais un montage.
   */
  cover: string
  /** Photos d'origine du tableau. La première sert aussi d'image sur la page de paiement Stripe. */
  images: string[]
  /** Photos par teinte de cadre, si un jour un tableau en a dans les deux bois */
  gallery?: Partial<Record<Wood, string[]>>
  /** Film montré dans la galerie (aucun en ce moment : seulement les photos d'origine) */
  film?: FilmKey
  featured: boolean
  /** true = c'est un pack (duo, trio, lot de 4) et non une pièce seule */
  isBundle?: boolean
  bundleSize?: 2 | 3 | 4
  /** Lots : les tableaux du lot qui se vendent aussi seuls (la fiche de chacun propose alors le lot) */
  contains?: string[]
  /** Lots : le tableau qui ne se vend pas seul */
  only?: string
  /** Prix sur demande (n'est plus utilisé) */
  prixSurDemande?: boolean
  /**
   * true = rupture de stock : la fiche reste accessible mais n'apparaît dans
   * aucune liste, et le produit ne peut plus être commandé (fiche, panier,
   * paiement, flux Google et Pinterest suivent).
   * Pour le remettre en vente : supprimer la ligne dans le produit concerné.
   */
  outOfStock?: boolean
  prices: Partial<Record<Format, FormatPrice>>
  /** Affiche en papier, vendue sans cadre, à part des tableaux (/affiches). Absent : un tableau encadré */
  poster?: PosterInfo
}

export const FORMATS: Record<Format, string> = {
  '21x30': '21 × 30 cm',
  '30x40': '30 × 40 cm',
  '30x42': '30 × 42 cm',
  '40x50': '40 × 50 cm',
  '50x70': '50 × 70 cm',
  '61x91': '61 × 91 cm',
}

/** Le format des tableaux encadrés, le seul. */
export const DEFAULT_FORMAT: Format = '30x40'

/** Le format proposé d'abord : 30 × 40 pour un tableau, 30 × 42 (A3) pour une affiche. */
export const defaultFormat = (p: Product): Format => (p.poster ? '30x42' : DEFAULT_FORMAT)

/** Les formats où ce produit se vend : ceux où il a un prix, du plus petit au plus grand. */
export const formatsOf = (p: Product) => (Object.keys(FORMATS) as Format[]).filter((f) => p.prices[f])

/** Le format demandé s'il se vend pour ce produit, sinon celui proposé d'abord (anciens paniers). */
export const formatFor = (p: Product, value: unknown): Format => formatsOf(p).find((f) => f === value) ?? defaultFormat(p)

/** L'adresse de la fiche : les affiches sans cadre ont les leurs */
export const hrefOf = (p: Product) => `/${p.poster ? 'affiches' : 'boutique'}/${p.slug}`

/** Son nom hors de sa fiche : Sabr et Hubb existent en tableau et en affiche */
export const cartName = (p: Product) => (p.poster && !p.isBundle ? p.nameFr : p.name)

export const products: Product[] = [
  /* ─────────────────────────── TABLEAUX SEULS ─────────────────────────── */

  {
    id: 'allah-akbar-dore',
    slug: 'allahu-akbar-fond-dore',
    // L'adresse et l'id gardent l'ancien nom de l'édition : les liens et les commandes passées marchent toujours.
    nameFr: 'Allahu Akbar — Édition Pêche',
    name: 'Allahu Akbar',
    subtitle: 'Édition pêche',
    nameAr: 'الله أكبر',
    transliteration: 'Allahu Akbar',
    meaning: 'Dieu est le plus Grand',
    description:
      'Allahu Akbar, « Dieu est le plus grand », ouvre chaque prière. Au mur, ces mots remettent le reste à sa place. Ici sur fond pêche.',
    calligraphyDescription: '',
    hook: 'Dieu est plus grand que ce qui vous inquiète.',
    say: 'Je m’inquiète pour tout.',
    scene: 'Le loyer, le travail, les nouvelles qui tournent en boucle. Puis vient l’heure de la prière, et le reste attend.',
    answer: 'Plus grand que tout cela : Allahu Akbar.',
    gift: 'Pour le Ramadan ou pour l’Aïd',
    place: 'Le salon, ou le coin de la maison où l’on prie',
    moments: ['ramadan', 'aid'],
    seoTitle: 'Tableau Allahu Akbar avec cadre, calligraphie arabe',
    tags: ['seul', 'peche'],
    cover: '/images/products/allahu-akbar-peche.webp',
    images: ['/images/products/allahu-akbar-peche.webp'],
    featured: true,
    prices: {
      '30x40': { single: 37.99 },
    },
  },

  {
    id: 'allah-akbar-sombre',
    slug: 'allahu-akbar-fond-sombre',
    // L'adresse et l'id gardent l'ancien nom de l'édition : les liens et les commandes passées marchent toujours.
    nameFr: 'Allahu Akbar — Édition Aquarelle',
    name: 'Allahu Akbar',
    subtitle: 'Édition aquarelle',
    nameAr: 'الله أكبر',
    transliteration: 'Allahu Akbar',
    meaning: 'Dieu est le plus Grand',
    description:
      'Allahu Akbar, « Dieu est le plus grand » : plus grand que les soucis du jour. Lettres noires sur une aquarelle dorée, fond clair.',
    calligraphyDescription: '',
    hook: 'Dieu est le plus grand. Le reste peut attendre.',
    say: 'Le soir, je pense déjà à demain.',
    scene: 'Il est tard, la maison dort. Les soucis, eux, sont encore debout.',
    answer: 'Au mur, des mots plus grands qu’eux : Allahu Akbar.',
    gift: 'À un proche, pour l’Aïd',
    place: 'Un salon clair, un bureau',
    moments: ['ramadan', 'aid'],
    seoTitle: 'Tableau Allahu Akbar aquarelle, calligraphie arabe',
    tags: ['seul', 'aqua'],
    cover: '/images/products/allah-akbar-1.png',
    images: ['/images/products/allah-akbar-1.png'],
    featured: true,
    prices: {
      '30x40': { single: 37.99 },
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
      'Salam veut dire la paix. C’est aussi le mot que l’on se dit en arrivant : dans une entrée, il accueille vos proches avant vous.',
    calligraphyDescription: '',
    hook: 'La paix, une fois la porte fermée.',
    say: 'Je ramène ma journée à la maison.',
    scene: 'Le travail, les transports, le bruit. Vous posez les clés, et tout est encore là.',
    answer: 'Face à la porte, un seul mot : Salam.',
    sceneImg: '/images/products/salam-3.png',
    gift: 'À quelqu’un qui emménage',
    place: 'L’entrée, face à la porte',
    moments: ['ramadan', 'aid'],
    seoTitle: 'Tableau Salam, la paix en calligraphie arabe',
    tags: ['seul', 'mini'],
    // Thé, dattes, tableau bien visible.
    cover: '/images/products/salam-1.png',
    images: [
      '/images/products/salam-1.png',
      '/images/products/salam-3.png',
    ],
    featured: true,
    prices: {
      '30x40': { single: 35.99 },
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
    description:
      'Subhanallah, « gloire à Dieu », est ce que l’on dit devant ce qui émerveille. Un tableau pour garder ce regard à la maison. Ici sur fond pêche.',
    calligraphyDescription: '',
    hook: 'Gloire à Dieu, devant ce qui est beau.',
    say: 'Je passe à côté des belles choses.',
    scene: 'Un ciel du soir, la mer, un enfant qui rit. On est là, mais on regarde son téléphone.',
    answer: 'S’arrêter, et le dire : Subhanallah.',
    gift: 'Pour l’Aïd, ou pour une naissance',
    place: 'Le salon, face au canapé',
    moments: ['ramadan', 'aid'],
    seoTitle: 'Tableau Subhanallah avec cadre, calligraphie arabe',
    tags: ['seul', 'peche'],
    cover: '/images/products/subhanallah-peche.webp',
    images: ['/images/products/subhanallah-peche.webp'],
    featured: true,
    prices: {
      '30x40': { single: 34.99 },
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
      'Sabr veut dire la patience. C’est le mot que l’on se répète en attendant une réponse, une guérison, des jours meilleurs. Au mur, on le retrouve chaque matin.',
    calligraphyDescription: 'Fond blanc et sable, lettres vert profond.',
    hook: 'La patience, pour les jours où elle manque.',
    say: 'Je perds patience pour un rien.',
    scene: '7 h 40. Il manque une botte, tout le monde est en retard, et le ton monte.',
    answer: 'Vous levez les yeux : Sabr.',
    gift: 'À un proche qui traverse un moment difficile',
    place: 'L’entrée, la cuisine, le bureau : là où l’on passe chaque matin',
    moments: ['ramadan', 'aid'],
    seoTitle: 'Tableau Sabr avec cadre, la patience, calligraphie arabe',
    tags: ['seul', 'mini'],
    cover: '/images/products/sabr.png',
    images: ['/images/products/sabr.png'],
    featured: true,
    prices: {
      '30x40': { single: 35.99 },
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
      'Hubb veut dire l’amour. Au mur d’une chambre ou d’un salon, il le dit à votre place, tous les jours.',
    calligraphyDescription: 'Fond blanc et sable, lettres vert profond.',
    hook: 'L’amour, qu’on oublie de se dire.',
    say: 'On ne se le dit plus.',
    scene: 'Qui va chercher le pain, qui a sorti la poubelle ? On se dit tout, sauf l’essentiel.',
    answer: 'Au-dessus du lit, un mot s’en charge : Hubb.',
    gift: 'À des mariés, à votre moitié, à votre mère',
    place: 'Une chambre à deux, le salon',
    moments: ['meres'],
    seoTitle: 'Tableau Hubb, l’amour en calligraphie arabe',
    tags: ['seul', 'mini'],
    cover: '/images/products/hubb.png',
    images: ['/images/products/hubb.png'],
    featured: true,
    prices: {
      '30x40': { single: 34.99 },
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
      'Hulm veut dire le rêve, celui de la nuit comme celui que l’on poursuit. Au-dessus d’un bureau, il rappelle pourquoi on s’y remet.',
    calligraphyDescription: 'Fond blanc et sable, lettres vert profond.',
    hook: 'Le rêve que vous gardez pour plus tard.',
    say: 'Je remets toujours mon projet à plus tard.',
    scene: 'Le diplôme, la maison, le grand départ : ce sera quand il y aura le temps.',
    answer: 'Ce soir, au-dessus du bureau, un mot vous attend : Hulm.',
    gift: 'À un enfant, à un étudiant, à quelqu’un qui se lance',
    place: 'Une chambre, au-dessus d’un bureau',
    seoTitle: 'Tableau Hulm, le rêve en calligraphie arabe',
    tags: ['seul', 'mini'],
    cover: '/images/products/hulm.png',
    images: ['/images/products/hulm.png'],
    featured: false,
    prices: {
      '30x40': { single: 36.99 },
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
      'Bismillah, « au nom de Dieu », se dit avant de commencer chaque chose. Lettres noires sur une aquarelle dorée, fond clair.',
    calligraphyDescription: '',
    hook: 'Au nom de Dieu, pour tout ce qui commence.',
    say: 'À table, chacun commence de son côté.',
    scene: 'Le repas est servi, un téléphone est encore allumé, une chaise est vide.',
    answer: 'Quelqu’un le dit, les autres suivent : Bismillah.',
    gift: 'Pour un emménagement, ou l’ouverture d’un commerce',
    place: 'La salle à manger, la cuisine, l’entrée',
    moments: ['ramadan', 'aid'],
    seoTitle: 'Tableau Bismillah aquarelle, calligraphie arabe',
    tags: ['seul', 'aqua'],
    cover: '/images/products/bismillah-aquarelle-1.webp',
    images: ['/images/products/bismillah-aquarelle-1.webp'],
    featured: true,
    prices: {
      '30x40': { single: 35.99 },
    },
  },

  {
    id: 'bismillah-dore',
    slug: 'bismillah-fond-dore',
    // L'adresse et l'id gardent l'ancien nom de l'édition, comme pour Allahu Akbar
    nameFr: 'Bismillah — Édition Pêche',
    name: 'Bismillah',
    subtitle: 'Édition pêche',
    nameAr: 'بسم الله',
    transliteration: 'Bismillah',
    meaning: 'Au nom de Dieu',
    description:
      'Bismillah, « au nom de Dieu », est ce que l’on dit avant de commencer. Au salon ou près de la table, on l’a sous les yeux au bon moment. Ici sur fond pêche.',
    calligraphyDescription: '',
    hook: 'Au nom de Dieu, avant de commencer.',
    say: 'Je commence tout en courant.',
    scene: 'Le café est encore chaud, la journée attend déjà. On s’y jette sans respirer.',
    answer: 'Un mot, avant de se lancer : Bismillah.',
    sceneImg: '/images/products/bismillah-peche-2.webp',
    gift: 'Pour le Ramadan, pour une nouvelle maison',
    place: 'Le salon, la salle à manger',
    moments: ['ramadan', 'aid'],
    seoTitle: 'Tableau Bismillah avec cadre, calligraphie arabe',
    tags: ['seul', 'peche'],
    cover: '/images/products/bismillah-peche-1.webp',
    images: [
      '/images/products/bismillah-peche-1.webp',
      '/images/products/bismillah-peche-2.webp',
    ],
    featured: true,
    prices: {
      '30x40': { single: 35.99 },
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
      'Subhanallah, « gloire à Dieu », se dit devant ce qui émerveille : la mer, la nuit, un enfant qui dort. Lettres noires sur une aquarelle dorée, fond clair.',
    calligraphyDescription: '',
    hook: 'Gloire à Dieu, quand les mots manquent.',
    say: 'Je ne regarde plus ce qui est beau.',
    scene: 'La chambre est silencieuse, le bébé dort enfin. Ces moments-là passent vite.',
    answer: 'Vous restez là, à regarder : Subhanallah.',
    gift: 'À de jeunes parents, pour l’Aïd',
    place: 'L’entrée, un coin calme du salon',
    moments: ['ramadan', 'aid'],
    seoTitle: 'Tableau Subhanallah aquarelle, calligraphie arabe',
    tags: ['seul', 'aqua'],
    cover: '/images/products/subhanallah-aquarelle-1.webp',
    images: ['/images/products/subhanallah-aquarelle-1.webp'],
    featured: true,
    prices: {
      '30x40': { single: 35.99 },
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
      'Trois tableaux assortis dans des tons d’aquarelle : Bismillah (« au nom de Dieu »), Subhanallah (« gloire à Dieu ») et Allahu Akbar (« Dieu est le plus grand »).',
    calligraphyDescription: '',
    hook: 'Le mur du salon, prêt à recevoir.',
    say: 'Des invités arrivent, et le mur est vide.',
    scene: 'Le thé est prêt, la table est mise. Au-dessus du canapé, toujours rien.',
    answer: 'Trois tableaux assortis, et la pièce est prête.',
    gift: 'Pour un mariage, une nouvelle maison',
    place: 'Au-dessus d’un canapé : un peu plus d’un mètre de mur, côte à côte',
    moments: ['ramadan', 'aid'],
    seoTitle: 'Trio aquarelle Bismillah, Subhanallah, Allahu Akbar',
    tags: ['lot', 'aqua'],
    cover: '/images/products/trio-aquarelle-1.webp',
    images: ['/images/products/trio-aquarelle-1.webp'],
    featured: true,
    isBundle: true,
    bundleSize: 3,
    contains: ['bismillah-aquarelle', 'subhanallah-aquarelle', 'allah-akbar-sombre'],
    prices: {
      '30x40': { single: 89.99 },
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
      'Deux tableaux assortis, à accrocher côte à côte : Bismillah, « au nom de Dieu », et Subhanallah, « gloire à Dieu ».',
    calligraphyDescription: 'Les deux tableaux ont le même format.',
    hook: 'Commencer, puis s’émerveiller.',
    say: 'Un seul cadre se perd sur mon mur.',
    scene: 'On l’accroche, on recule de trois pas, et il a l’air tout petit.',
    answer: 'Deux mots, côte à côte.',
    sceneImg: '/images/products/duo-bismillah-peche-1.webp',
    gift: 'Pour une nouvelle maison',
    place: 'Au-dessus d’un bureau ou d’un canapé : environ 75 cm de mur',
    moments: ['ramadan', 'aid'],
    seoTitle: 'Duo Bismillah et Subhanallah, 2 tableaux encadrés',
    tags: ['lot', 'peche'],
    cover: '/images/products/duo-bismillah-peche-2.webp',
    images: [
      '/images/products/duo-bismillah-peche-2.webp',
      '/images/products/duo-bismillah-peche-3.webp',
      '/images/products/duo-bismillah-peche-1.webp',
    ],
    featured: true,
    isBundle: true,
    bundleSize: 2,
    contains: ['bismillah-dore', 'subhanallah'],
    // Baisse à 59,99. L'ancien prix reste la base jusqu'à la fin de l'offre (58,49 remise comprise).
    prices: {
      '30x40': { single: 59.99, until: { day: '2027-01-03', price: 64.99 } },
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
      'Trois mots que l’on dit rarement à ses parents : la gratitude (Chukr), la patience (Sabr) et l’amour (Hubb). À accrocher en ligne ou en triangle.',
    calligraphyDescription: 'Les trois tableaux ont le même format et les mêmes couleurs.',
    hook: 'La gratitude, la patience, l’amour.',
    say: 'J’oublie de leur dire merci.',
    scene: 'Toute une enfance, vos parents ont attendu, pardonné, recommencé.',
    answer: 'Merci, pour votre patience et votre amour.',
    sceneImg: '/images/products/trio-chukr-2.png',
    gift: 'À vos parents, à des mariés',
    place: 'Au-dessus d’un canapé : un peu plus d’un mètre de mur, en ligne',
    moments: ['aid', 'meres'],
    seoTitle: 'Trio Chukr, Sabr, Hubb : 3 tableaux calligraphie arabe',
    tags: ['lot', 'mini'],
    cover: '/images/products/trio-chukr-1.png',
    images: [
      '/images/products/trio-chukr-1.png',
      '/images/products/trio-chukr-2.png',
    ],
    featured: true,
    isBundle: true,
    bundleSize: 3,
    contains: ['sabr', 'hubb'],
    only: 'Chukr',
    prices: {
      '30x40': { single: 89.99 },
    },
  },

  {
    id: 'trio-bismillah',
    slug: 'trio-bismillah-subhanallah-allahuakbar',
    nameFr: 'Trio Bismillah · Subhanallah · Allahu Akbar',
    name: 'Trio Bismillah · Subhanallah · Allahu Akbar',
    subtitle: 'Édition pêche',
    nameAr: 'بسم الله · سبحان الله · الله أكبر',
    transliteration: 'Bismillah · Subhanallah · Allahu Akbar',
    meaning: 'Au nom de Dieu · Gloire à Dieu · Dieu est le plus Grand',
    description:
      'Trois tableaux déjà assortis sur fond pêche : Bismillah (« au nom de Dieu »), Subhanallah (« gloire à Dieu ») et Allahu Akbar (« Dieu est le plus grand »).',
    calligraphyDescription: '',
    hook: 'Ce que l’on dit chaque jour, enfin au mur.',
    say: 'Mon salon n’est jamais fini.',
    scene: 'Le canapé est là, la table aussi. Au-dessus, le mur est vide depuis des mois.',
    answer: 'Trois tableaux, une commande : c’est fait.',
    gift: 'Pour le Ramadan et pour l’Aïd',
    place: 'Au-dessus d’un canapé : un peu plus d’un mètre de mur, côte à côte',
    moments: ['ramadan', 'aid'],
    seoTitle: 'Trio Bismillah, Subhanallah, Allahu Akbar encadré',
    tags: ['lot', 'peche'],
    cover: '/images/products/trio-bismillah-peche.webp',
    images: ['/images/products/trio-bismillah-peche.webp'],
    featured: false,
    isBundle: true,
    bundleSize: 3,
    contains: ['bismillah-dore', 'subhanallah', 'allah-akbar-dore'],
    prices: {
      '30x40': { single: 89.99 },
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
      'Trois mots : la patience (Sabr), la gratitude (Chukr) et la confiance en Dieu (Tawakkul). Ce trio est épuisé pour le moment.',
    calligraphyDescription: 'Les trois tableaux ont le même fond, inspiré des tapis persans.',
    say: 'J’attends, et je doute.',
    scene: 'Une réponse, une guérison, un papier : on compte les jours.',
    answer: 'La patience, la gratitude, la confiance.',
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
      '30x40': { single: 89.99 },
    },
  },
]

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug)

/** Prix d'un produit (ou d'un lot) à cet instant et dans ce format, avant toute remise (lib/aov.ts) */
export function priceOf(p: Product, now: number, format: Format = defaultFormat(p)): number {
  const { single, until } = p.prices[format] ?? p.prices[defaultFormat(p)]!
  return until && parisDay(now) <= until.day ? until.price : single
}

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

/** Les 4 premiers tableaux de l'accueil. */
const HOME_ORDER = ['sabr', 'hubb', 'hulm', 'trio-chukr-sabr-hubb']
export const homeProducts = (): Product[] =>
  HOME_ORDER.map((id) => products.find((p) => p.id === id)).filter(
    (p): p is Product => !!p && !p.outOfStock
  )

/**
 * Accueil : tous les tableaux en stock, rangés par famille. Un tableau en stock absent d'ici n'apparaît pas
 * sur l'accueil : l'ajouter à sa famille.
 */
const HOME_FAMILIES: { id: string; title: string; sub: string; ids: string[] }[] = [
  { id: 'mots', title: 'Les mots', sub: 'Patience, amour, rêve, paix.', ids: ['sabr', 'hubb', 'hulm', 'salam'] },
  {
    id: 'invocations',
    title: 'Les invocations',
    sub: 'Bismillah, Subhanallah, Allahu Akbar.',
    ids: ['bismillah-dore', 'bismillah-aquarelle', 'subhanallah', 'subhanallah-aquarelle', 'allah-akbar-dore', 'allah-akbar-sombre'],
  },
  {
    id: 'lots',
    title: 'Les lots',
    sub: 'Deux ou trois tableaux assortis.',
    ids: ['trio-chukr-sabr-hubb', 'duo-bismillah', 'trio-bismillah', 'trio-aquarelle'],
  },
]
export const homeFamilies = () =>
  HOME_FAMILIES.map((f) => ({
    ...f,
    products: f.ids
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => !!p && !p.outOfStock),
  })).filter((f) => f.products.length > 0)

/** Prix le plus bas affiché (« dès 34,99 € »). */
export const lowestPrice = (now: number) => Math.min(...listedProducts().map((p) => priceOf(p, now)))

/** La photo du moment, dans ce bois */
export const sceneOf = (p: Product, wood: Wood) => (typeof p.sceneImg === 'string' ? p.sceneImg : p.sceneImg?.[wood])

/** Les photos d'origine : en hauteur, avec des textes que l'on ne coupe jamais. */
export const isLegacyImage = (src: string) => src.startsWith('/images/products/')

/**
 * Où sont les tableaux sur ces photos : haut et bas en part de la hauteur, avec une marge, puis largeur
 * divisée par hauteur. Sur téléphone, la fiche agrandit la photo sur cette zone : le plafond et le sol
 * sortent du cadre, jamais un tableau. La photo entière s'ouvre d'un toucher.
 */
const WALL_ZONES: Record<string, [number, number, number]> = {
  'sabr.png': [0.2, 0.84, 0.7561],
  'hubb.png': [0.2, 0.79, 0.7775],
  'hulm.png': [0.21, 0.81, 0.7568],
  'trio-chukr-1.png': [0.17, 0.57, 0.7568],
  'trio-chukr-2.png': [0.37, 0.72, 0.7568],
  'allahu-akbar-peche.webp': [0.14, 0.58, 0.7566],
  'allah-akbar-1.png': [0.25, 0.77, 0.7568],
  'salam-1.png': [0.21, 0.69, 0.7568],
  'salam-3.png': [0.28, 0.62, 0.7568],
  'subhanallah-peche.webp': [0.19, 0.86, 0.7566],
  'bismillah-aquarelle-1.webp': [0.17, 0.55, 0.75],
  'bismillah-peche-1.webp': [0.16, 0.58, 0.75],
  'bismillah-peche-2.webp': [0.15, 0.54, 0.75],
  'subhanallah-aquarelle-1.webp': [0.15, 0.59, 0.75],
  'trio-aquarelle-1.webp': [0.17, 0.52, 0.8],
  'duo-bismillah-peche-1.webp': [0.17, 0.54, 0.7566],
  'duo-bismillah-peche-2.webp': [0.23, 0.58, 0.7566],
  'duo-bismillah-peche-3.webp': [0.22, 0.52, 0.7566],
  'trio-bismillah-peche.webp': [0.36, 0.76, 0.7566],
}
/** Le tableau est sur la droite de la photo : à moitié de largeur, dans un duo, on garde ce côté-là */
export const photoFocus = (src: string) => (src.endsWith('/allahu-akbar-peche.webp') ? '100% 50%' : undefined)

export function wallZone(src: string): Record<string, number> | undefined {
  const z = isLegacyImage(src) ? WALL_ZONES[src.split('/').pop()!] : undefined
  return z && { '--z0': z[0], '--z1': z[1], '--r': z[2] }
}

/** Photos de la fiche pour une teinte de cadre. */
export function galleryOf(p: Product, wood: Wood): string[] {
  return p.gallery?.[wood] ?? p.gallery?.naturel ?? p.images
}

/** Photo principale dans une teinte de cadre, si elle existe ; sinon la photo de la carte. */
export const photoFor = (p: Product, wood: Wood) => (wood === 'naturel' && p.gallery?.naturel?.[0]) || p.cover

/** Vrai si les photos montrent vraiment ce cadre-là. */
export const showsWood = (p: Product, wood: Wood) => Boolean(p.gallery?.[wood])

const STYLE_TAGS: Tag[] = ['mini', 'peche', 'aqua']
export const styleOf = (p: Product) => p.tags.find((t) => STYLE_TAGS.includes(t))

/** « Complétez votre mur » : les lots (pour un tableau seul), puis le même style. */
export function relatedProducts(p: Product, max = 4): Product[] {
  const list = listedProducts().filter((x) => x.id !== p.id)
  const lots = p.isBundle ? [] : list.filter((x) => x.isBundle)
  const style = styleOf(p)
  const same = style ? list.filter((x) => styleOf(x) === style) : list.filter((x) => x.isBundle)
  return [...lots, ...same].filter((x, i, a) => a.indexOf(x) === i).slice(0, max)
}
