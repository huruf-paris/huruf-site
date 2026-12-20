/**
 * Les remises automatiques, sans code. Un lot (duo ou trio) compte pour un article.
 *   Toute l'année : 10 % dès 2 articles.
 *   Pendant une offre : un taux dès le premier tableau, et un taux plus fort dès 2 articles.
 *   Les affiches sans cadre (product.poster) restent hors de l'offre datée : elles viennent d'arriver, elles
 *   n'ont pas de prix des 30 jours d'avant, donc rien à barrer. Elles gardent la remise de toute l'année, et
 *   elles comptent dans le nombre d'articles.
 *
 * Le montant payé est toujours recalculé par le serveur (app/api/checkout/route.ts) : impossible à
 * manipuler depuis le navigateur. Toutes les fonctions demandent l'heure (`now`), pour que l'affichage,
 * le panier et le paiement changent de taux au même moment.
 */
import { dayText, midnightAfter } from './dates'
import { plain } from './format'

/** À partir de ce nombre d'articles, le taux le plus fort s'applique */
export const AOV_MIN_ITEMS = 2

interface Rates {
  /** Sur un seul article */
  one: number
  /** Dès 2 articles */
  many: number
}

const ALL_YEAR: Rates = { one: 0, many: 0.1 }

export interface Offer extends Rates {
  /** Premier jour (flux Google et Pinterest) */
  firstDay: string
  /** Dernier jour compris : elle s'arrête à minuit, heure de Paris */
  lastDay: string
}

/**
 * L'offre en cours, ou `null` quand il n'y en a pas. Une seule ligne à changer : après le dernier jour,
 * les prix habituels reviennent d'eux-mêmes partout (bandeau, cartes, fiches, panier, paiement).
 * La fin est la même pour tout le monde. Ne jamais la repousser : ce serait une fausse urgence.
 * Prix barrés (article L112-1-1 du code de la consommation) : c'est le prix le plus bas des 30 jours
 * d'avant l'offre. Donc ne pas augmenter un prix puis le barrer, rien de barré hors d'une offre, et pas
 * de nouvelle offre dans les 30 jours qui suivent la fin de la précédente.
 */
export const OFFER: Offer | null = { one: 0.1, many: 0.15, firstDay: '2026-12-20', lastDay: '2027-01-03' }

const OFFER_END = OFFER ? midnightAfter(OFFER.lastDay) : 0

export const offerAt = (now: number) => (OFFER && now < OFFER_END ? { ...OFFER, end: OFFER_END } : null)

/** Une ligne de panier, vue par la remise */
export interface Line {
  unitPrice: number
  quantity: number
  product?: { poster?: unknown }
}
const isPoster = (l: Line) => Boolean(l.product?.poster)

/** Remise à cet instant pour ce nombre d'articles, en pourcentage entier (0 s'il n'y en a pas) */
export function percentAt(now: number, count: number, poster = false): number {
  const rates = (!poster && offerAt(now)) || ALL_YEAR
  return Math.round((count >= AOV_MIN_ITEMS ? rates.many : count > 0 ? rates.one : 0) * 100)
}

const cents = (n: number) => Math.round(n * 100) / 100

/**
 * Totaux d'un panier, avec le même arrondi partout : panier, cartes, fiche, duos, idées cadeaux.
 * `subtotal` est la somme des prix habituels, `total` ce que l'on paie, `was` le prix à barrer : le
 * même que `total` hors d'une offre, donc rien de barré. Un arrondi par taux : il n'y en a deux que
 * pendant une offre, quand des tableaux et des affiches sont dans le même panier (`mixed`).
 */
export function totalsOf(lines: Line[], now: number) {
  const count = lines.reduce((n, l) => n + l.quantity, 0)
  const byRate = new Map<number, number>()
  for (const l of lines) {
    const rate = percentAt(now, count, isPoster(l))
    byRate.set(rate, cents((byRate.get(rate) ?? 0) + l.unitPrice * l.quantity))
  }
  const rates = Array.from(byRate.keys())
  const subtotal = cents(Array.from(byRate.values()).reduce((t, s) => t + s, 0))
  const discount = Array.from(byRate).reduce((t, [rate, s]) => t + Math.round(s * rate), 0) / 100
  const total = cents(subtotal - discount)
  const sale = Boolean(offerAt(now)) && !lines.every(isPoster)
  return { count, subtotal, percent: rates.length ? Math.max(...rates) : 0, mixed: rates.length > 1, discount, total, was: sale ? subtotal : total }
}

/**
 * La remise côté paiement : le coupon Stripe à appliquer, ou rien. Une commande commencée avant minuit
 * garde la remise qu'elle a vue : le serveur l'accepte encore deux heures.
 * Un seul taux : un coupon en pourcentage, toujours le même (`id`). Deux taux : un montant, pour cette
 * commande seulement. `name` est écrit sur la page de paiement (40 caractères au plus).
 */
const GRACE_MS = 2 * 60 * 60 * 1000
export type Coupon = { name: string } & ({ id: string; percent: number } | { amountCents: number })
export function couponAt(now: number, lines: Line[]): Coupon | null {
  const seen = now - GRACE_MS
  const { count, percent, mixed, discount } = totalsOf(lines, seen)
  if (!discount) return null
  if (mixed)
    return {
      amountCents: Math.round(discount * 100),
      name: `Tableaux -${percentAt(seen, count)} %, affiches -${percentAt(seen, count, true)} %`,
    }
  const offer = lines.every(isPoster) ? null : offerAt(seen)
  return offer
    ? { id: `OFFRE${percent}-${offer.lastDay}`, percent, name: `Offre jusqu'au ${plain(dayText(offer.lastDay))}, -${percent} %` }
    : { id: `DES2-${percent}`, percent, name: `Remise dès ${AOV_MIN_ITEMS} articles, -${percent} %` }
}

/** Un article pris seul : ce que l'on paie, et le prix à barrer (le même quand il n'y a pas d'offre) */
export function priceNow(price: number, now: number, product?: Line['product']) {
  const { total, was } = totalsOf([{ unitPrice: price, quantity: 1, product }], now)
  return { now: total, was }
}

/**
 * Le prix de chaque ligne d'un panier. Pendant une offre : ce que l'on paie vraiment, et le prix à
 * barrer ; l'arrondi suit le cumul de chaque taux, la somme des lignes est le total au centime près.
 * Hors d'une offre, ou s'il n'y a que des affiches : le prix habituel, la remise du panier a sa propre
 * ligne sous le total.
 */
export function linesNow(lines: Line[], now: number): { now: number; was: number }[] {
  const sale = Boolean(offerAt(now)) && !lines.every(isPoster)
  const count = lines.reduce((n, l) => n + l.quantity, 0)
  const sums = new Map<number, number>()
  return lines.map((l) => {
    const rate = sale ? percentAt(now, count, isPoster(l)) : 0
    const paid = (subtotal: number) => Math.round(subtotal * 100) - Math.round(subtotal * rate)
    const was = cents(l.unitPrice * l.quantity)
    const before = sums.get(rate) ?? 0
    const after = cents(before + was)
    sums.set(rate, after)
    return { now: (paid(after) - paid(before)) / 100, was }
  })
}
