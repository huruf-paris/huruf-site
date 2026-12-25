import { SHIP_SENTENCE, shipDays } from '../lib/dates'
import type { FilmKey, Tag, Wood } from './products'

/** Les deux teintes de cadre, au même prix. `label` part aussi dans la commande. */
export const WOODS: Record<Wood, { label: string; desc: string; swatch: string }> = {
  noyer: { label: 'Noyer', desc: 'Brun, veiné', swatch: '/images/bois-noyer.webp' },
  naturel: { label: 'Bois naturel', desc: 'Clair, blond', swatch: '/images/bois-naturel.webp' },
}
export const WOOD_KEYS: Wood[] = ['noyer', 'naturel']
export const DEFAULT_WOOD: Wood = 'noyer'

/** Ce que porte une affiche à la place du bois : panier, paiement, mails */
export const NO_FRAME = 'Sans cadre'

/** Retrouve la teinte à partir du nom enregistré dans le panier. */
export function woodFromLabel(label: string | undefined): Wood {
  return label === WOODS.naturel.label ? 'naturel' : 'noyer'
}

/** Films du studio. `slug` = fiche du tableau montré dans le film. */
export const FILMS: Record<FilmKey, { title: string; slug?: string }> = {
  accueil: { title: 'Hubb dans son cadre noyer', slug: 'hubb-amour' },
  montage: { title: 'Le montage', slug: 'sabr-patience' },
  tournante: { title: 'La scène tournante' },
  trio: { title: 'Un, deux, trois', slug: 'trio-chukr-sabr-hubb' },
  journee: { title: 'Du matin au soir', slug: 'hulm-reve' },
}
export const HOME_FILMS: FilmKey[] = ['montage', 'tournante', 'trio', 'journee']
export const filmSrc = (k: FilmKey) => `/films/${k}.mp4`
export const filmPoster = (k: FilmKey) => `/films/${k}.webp`

/** Filtres de la boutique */
export const CATEGORIES: [Tag | 'tous', string][] = [
  ['tous', 'Tous'],
  ['seul', 'Tableaux seuls'],
  ['lot', 'Lots de 2 ou 3'],
  ['mini', 'Minimalistes'],
  ['peche', 'Fond pêche'],
  ['aqua', 'Aquarelles'],
]

/** Avis réels (dates fixes, mois et année). Pas de nombre d'avis ni de note moyenne. */
export interface Review {
  q: string
  a: string
  d: string
  src?: string
}
export const REVIEWS: Review[] = [
  { q: 'Acheté en cadeau pour ma mère, elle a adoré. La calligraphie est vraiment belle.', a: 'Karim M.', d: 'Juin 2026' },
  {
    q: 'Jolie tableau, livraison rapide, très contente de ma commande. Je vous le recommande…',
    a: 'Anlabati M.',
    d: 'Juin 2026',
    src: 'Google',
  },
  { q: 'Très beau tableau, rapport qualité prix très intéressant.', a: 'N.', d: 'Juin 2026' },
  { q: 'Vendeur sympa et réactif. Produit parfaitement conforme.', a: 'clem4475', d: '2025', src: 'Vinted' },
  { q: 'Parfait, très satisfait, professionnel et soigné, envoi rapide.', a: 'Naomie P.', d: 'Mars 2026' },
  { q: 'Merci parfait et très bien emballé !', a: 'Z.', d: 'Avril 2026' },
  { q: 'Parfait, merci pour l’envoi rapide.', a: 'sewiwine95', d: '2025', src: 'Vinted' },
]

/**
 * Où nous livrons, livraison offerte : l'Union européenne, la Suisse et Monaco. La même liste pour le paiement et les mails.
 * Le transporteur a un seul tarif pour l'Union européenne et la Suisse ; Monaco est au tarif de la France.
 */
export const SHIP_COUNTRIES = {
  FR: 'France',
  DE: 'Allemagne',
  AT: 'Autriche',
  BE: 'Belgique',
  BG: 'Bulgarie',
  CY: 'Chypre',
  HR: 'Croatie',
  DK: 'Danemark',
  ES: 'Espagne',
  EE: 'Estonie',
  FI: 'Finlande',
  GR: 'Grèce',
  HU: 'Hongrie',
  IE: 'Irlande',
  IT: 'Italie',
  LV: 'Lettonie',
  LT: 'Lituanie',
  LU: 'Luxembourg',
  MT: 'Malte',
  NL: 'Pays-Bas',
  PL: 'Pologne',
  PT: 'Portugal',
  RO: 'Roumanie',
  SK: 'Slovaquie',
  SI: 'Slovénie',
  SE: 'Suède',
  CZ: 'Tchéquie',
  CH: 'Suisse',
  MC: 'Monaco',
} as const
/**
 * Ce que le site en dit : « livraison offerte » dit toujours où, sans citer les pays.
 * Ceux que nous ne livrons pas sont dans la FAQ (Livraison), la zone exacte dans les CGV (§5) : changer un pays
 * ci-dessus, c'est aussi revoir ces deux textes.
 */
export const SHIP_ZONE = 'en\u00a0Europe'

/** Questions de l'accueil (les mêmes réponses que la page Questions) */
export const HOME_FAQ: [string, string][] = [
  ['Le cadre est-il inclus ?', 'Oui, avec chaque tableau. Vous choisissez la teinte : noyer ou bois naturel, au même prix. Les affiches, elles, sont vendues sans cadre.'],
  ['Quand ma commande part-elle ?', `${SHIP_SENTENCE} Vous recevez ensuite un email avec le numéro de suivi.`],
  ['Où livrez-vous ?', 'En Europe, et la livraison est offerte, sans minimum d’achat. Les quelques pays que nous ne livrons pas sont dans la page Questions.'],
  ['Comment marche la remise ?', 'Toute l’année, 10 % sont retirés du total dès 2 articles, sans code. Pendant une offre sur les tableaux, leur remise commence dès le premier : les taux et la date de fin sont écrits en haut du site. Un lot compte pour un article.'],
  ['Puis-je retourner un tableau ?', 'Oui. Vous avez 14 jours après réception pour nous le retourner, dans son emballage d’origine et en parfait état.'],
  ['Et s’il arrive abîmé ?', 'Écrivez-nous dans les 48 heures avec des photos du colis et du tableau : nous vous envoyons un tableau de remplacement sans frais.'],
]

/** Rappels du menu */
export const MENU_KEYS: ['truck' | 'clock' | 'back' | 'lock', string][] = [
  ['truck', `Livraison offerte ${SHIP_ZONE}`],
  ['clock', `Tableaux expédiés sous ${shipDays(false)}`],
  ['back', 'Retour sous 14 jours'],
  ['lock', 'Paiement sécurisé par carte'],
]

export const CONTACT_EMAIL = 'contact@huruf-paris.fr'
export const WELCOME_CODE = 'HURUF10'

export const SOCIALS = {
  instagram: 'https://www.instagram.com/huruf.paris',
  tiktok: 'https://www.tiktok.com/@huruf.paris',
  pinterest: 'https://fr.pinterest.com/huruf_paris/',
}
