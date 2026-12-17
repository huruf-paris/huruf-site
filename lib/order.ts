/**
 * Ce qu'une commande dit de chaque article : son nom, le bois du cadre, le
 * détail et l'image. Partagé par la page de paiement Stripe (app/api/checkout)
 * et les mails de commande (app/api/webhook, lib/emails.ts).
 *
 * Imports relatifs (pas « @/ ») : ce fichier est aussi compilé seul pour
 * tester les mails hors de Next.
 */
import { DEFAULT_FORMAT, FORMATS, showsWood, type Format, type Product, type Wood } from '../data/products'
import { WOODS } from '../data/site'
import { SITE_URL } from './seo'

/**
 * Bois du cadre à partir de ce que le panier envoie (« Noyer », « Bois naturel »).
 * Tout le reste (anciens cadres noir, doré, blanc, ou rien) devient le noyer,
 * la teinte par défaut, comme dans le panier (context/CartContext.tsx).
 */
export const woodOf = (frameColor: unknown): Wood => (frameColor === WOODS.naturel.label ? 'naturel' : 'noyer')

/** « Noyer » ou « Bois naturel » : le nom du bois tel qu'il part dans la commande. */
export const woodLabel = (wood: Wood) => WOODS[wood].label

/**
 * Nom de l'article sur la page de paiement et dans les mails, sans tiret long :
 * « Hubb · L’amour », « Trio Chukr · Sabr · Hubb »,
 * « Trio Bismillah · Subhanallah · Allahu Akbar, édition dorée ».
 */
export function orderName(p: Product): string {
  if (!p.isBundle) return `${p.name} · ${p.subtitle}`
  // Les lots dont le nom liste déjà les mots : on ajoute seulement l'édition
  if (p.name.includes('·')) return /^Édition/.test(p.subtitle) ? `${p.name}, ${p.subtitle.toLowerCase()}` : p.name
  return `${p.name} · ${p.subtitle}`
}

/**
 * Ligne sous le nom : le bois choisi d'abord, puis le format.
 * « Cadre noyer · 30 × 40 cm », « Cadres bois naturel · 3 tableaux 30 × 40 cm ».
 */
export function orderDetail(p: Product, wood: Wood, isLot = false, format: Format = DEFAULT_FORMAT): string {
  const bois = woodLabel(wood).toLowerCase()
  const size = FORMATS[format]
  if (p.isBundle && p.bundleSize) return `Cadres ${bois} · ${p.bundleSize} tableaux ${size}`
  // Ancien « lot de 3 du même tableau » : plus proposé, encore accepté pour les anciens paniers
  if (isLot) return `Lot de 3 · Cadres ${bois} · ${size}`
  return `Cadre ${bois} · ${size}`
}

/**
 * Image de l'article sur la page de paiement : le rendu du studio dans le bois
 * choisi quand il existe, sinon la photo principale du tableau.
 * Copies JPEG dans public/images/stripe (refaites par `node scripts/stripe-images.mjs`
 * après un ajout de tableau ou de rendu) : le format le plus sûr pour Stripe.
 */
export const stripeImagePath = (p: Product, wood: Wood) =>
  `/images/stripe/${showsWood(p, wood) ? `${p.id}-${wood}` : p.id}.jpg`

/** Adresse complète (https, site en ligne) : Stripe va chercher l'image lui-même. */
export const stripeImageUrl = (p: Product, wood: Wood) => `${SITE_URL}${stripeImagePath(p, wood)}`
