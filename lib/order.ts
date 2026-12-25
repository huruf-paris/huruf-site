/**
 * Ce qu'une commande dit de chaque article : son nom, le bois du cadre, le
 * détail et l'image. Partagé par la page de paiement Stripe (app/api/checkout)
 * et les mails de commande (app/api/webhook, lib/emails.ts).
 *
 * Imports relatifs (pas « @/ ») : ce fichier est aussi compilé seul pour
 * tester les mails hors de Next.
 */
import { FORMATS, defaultFormat, showsWood, type Format, type Product, type Wood } from '../data/products'
import { NO_FRAME, WOODS } from '../data/site'
import { SITE_URL } from './seo'

/**
 * Bois du cadre à partir de ce que le panier envoie (« Noyer », « Bois naturel »).
 * Tout le reste (anciens cadres noir, doré, blanc, ou rien) devient le noyer,
 * la teinte par défaut, comme dans le panier (context/CartContext.tsx).
 */
export const woodOf = (frameColor: unknown): Wood => (frameColor === WOODS.naturel.label ? 'naturel' : 'noyer')

/** « Noyer » ou « Bois naturel » : le nom du bois tel qu'il part dans la commande. */
export const woodLabel = (wood: Wood) => WOODS[wood].label

/** Le cadre d'un article tel qu'il part dans la commande : le bois, ou « Sans cadre » pour une affiche. */
export const frameLabel = (p: Product, wood: Wood) => (p.poster ? NO_FRAME : woodLabel(wood))

/**
 * Nom de l'article sur la page de paiement et dans les mails, sans tiret long :
 * « Hubb · L’amour », « Trio Chukr · Sabr · Hubb »,
 * « Trio Bismillah · Subhanallah · Allahu Akbar, édition pêche »,
 * « Affiche Nour · La lumière », « Lot de 3 affiches : Nour · Rahma · Sabr ».
 */
export function orderName(p: Product): string {
  if (p.poster) return p.isBundle ? p.nameFr : `${p.nameFr} · ${p.subtitle}`
  if (!p.isBundle) return `${p.name} · ${p.subtitle}`
  // Les lots dont le nom liste déjà les mots : on ajoute seulement l'édition
  if (p.name.includes('·')) return /^Édition/.test(p.subtitle) ? `${p.name}, ${p.subtitle.toLowerCase()}` : p.name
  return `${p.name} · ${p.subtitle}`
}

/**
 * Ligne sous le nom : le bois choisi d'abord, puis le format.
 * « Cadre noyer · 30 × 40 cm », « Cadres bois naturel · 3 tableaux 30 × 40 cm »,
 * « Sans cadre · 50 × 70 cm », « Sans cadre · 3 affiches 50 × 70 cm ».
 */
export function orderDetail(p: Product, wood: Wood, format: Format = defaultFormat(p)): string {
  const bois = woodLabel(wood).toLowerCase()
  const size = FORMATS[format]
  if (p.poster) return `${NO_FRAME} · ${p.bundleSize ? `${p.bundleSize} affiches ` : ''}${size}`
  if (p.isBundle && p.bundleSize) return `Cadres ${bois} · ${p.bundleSize} tableaux ${size}`
  return `Cadre ${bois} · ${size}`
}

/**
 * Image de l'article sur la page de paiement : la photo dans le bois choisi quand elle existe, sinon la
 * photo principale. Copies JPEG dans public/images/stripe (refaites par `node scripts/stripe-images.mjs`
 * après un ajout) : le format le plus sûr pour Stripe.
 */
export const stripeImagePath = (p: Product, wood: Wood) =>
  `/images/stripe/${showsWood(p, wood) ? `${p.id}-${wood}` : p.id}.jpg`

/** Référence courte d'une commande, la même dans les mails et dans Google Analytics : la fin du numéro de Stripe */
export const orderRef = (sessionId: string) => sessionId.slice(-12).toUpperCase()

/**
 * Adresse complète (https, site en ligne) : Stripe va chercher l'image lui-même, et peut garder la sienne longtemps.
 * Le chiffre change quand une photo est remplacée.
 */
export const stripeImageUrl = (p: Product, wood: Wood) => `${SITE_URL}${stripeImagePath(p, wood)}?v=2`
