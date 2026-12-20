/**
 * Les vraies dates de la boutique, à l'heure de Paris.
 * Tout ce que le site annonce avec une date est calculé ici : départ du colis, fin d'une offre,
 * moments de l'année. Aucune date n'est écrite à la main dans une page, donc aucune ne peut rester
 * affichée après coup.
 *
 * Les jours sont des textes « 2026-12-19 » : ils se comparent avec < et >.
 */

const DAY = 86_400_000
const HOUR = 3_600_000
const MINUTE = 60_000

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

const PARIS = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' })

const noon = (day: string) => Date.parse(`${day}T12:00:00Z`)
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10)

/** Le jour qu'il est à Paris à cet instant */
export function parisDay(now: number): string {
  const part = Object.fromEntries(PARIS.formatToParts(now).map((p) => [p.type, p.value]))
  return `${part.year}-${part.month}-${part.day}`
}

export const addDays = (day: string, n: number) => iso(noon(day) + n * DAY)

/** « 28 décembre », « 1er janvier » */
export function dayText(day: string): string {
  const [, m, d] = day.split('-').map(Number)
  return `${d === 1 ? '1er' : d}\u00a0${MONTHS[m - 1]}`
}

/* ── Jours ouvrés ── */

/** Dimanche de Pâques (algorithme de Butcher), pour les lundis et jeudis fériés */
function easter(y: number): string {
  const a = y % 19
  const b = Math.floor(y / 100)
  const c = y % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const g = Math.floor((8 * b + 13) / 25)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return `${y}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

const FIXED = ['01-01', '05-01', '05-08', '07-14', '08-15', '11-01', '11-11', '12-25']

function isHoliday(day: string): boolean {
  if (FIXED.includes(day.slice(5))) return true
  const e = easter(Number(day.slice(0, 4)))
  return [1, 39, 50].some((n) => addDays(e, n) === day) // lundi de Pâques, Ascension, lundi de Pentecôte
}

/**
 * Jours sans expédition, en plus des week-ends et des jours fériés : [premier jour, dernier jour], compris.
 * Toutes les dates de départ se décalent toutes seules.
 */
const CLOSED: [string, string][] = []

export function isWorkingDay(day: string): boolean {
  const w = new Date(noon(day)).getUTCDay()
  return w !== 0 && w !== 6 && !isHoliday(day) && !CLOSED.some(([a, b]) => day >= a && day <= b)
}

/**
 * Le délai d'expédition, en jours ouvrés : [au plus tôt, au plus tard]. Une affiche est imprimée à la commande.
 * Il n'est écrit qu'ici : pages, panier, page de paiement, mails, conditions de vente et dates calculées suivent.
 * Un panier mélangé part avec le délai le plus long.
 */
const SHIP: Record<'tableau' | 'affiche', [number, number]> = { tableau: [3, 5], affiche: [5, 8] }
export const shipRange = (poster: unknown) => SHIP[poster ? 'affiche' : 'tableau']

/** « 3 à 5 jours ouvrés » */
export const shipDays = (poster: unknown) => `${shipRange(poster).join(' à ')} jours ouvrés`

/** Quand on ne sait pas ce que la personne commande : les deux délais, ou un seul s'ils sont pareils */
export const SHIP_SENTENCE =
  shipDays(true) === shipDays(false)
    ? `Votre commande part sous ${shipDays(false)}.`
    : `Un tableau part sous ${shipDays(false)}, une affiche sous ${shipDays(true)}, le temps de l’imprimer.`

/** Dernier jour de départ du colis pour une commande passée ce jour-là */
export function shipBy(day: string, poster: unknown = false): string {
  let d = day
  for (let left = shipRange(poster)[1]; left > 0; ) {
    d = addDays(d, 1)
    if (isWorkingDay(d)) left--
  }
  return d
}

/** Dernier jour pour commander et garder cette même date de départ : souvent aujourd'hui, dimanche le week-end */
export function sameShipUntil(day: string, poster: unknown = false): string {
  const ship = shipBy(day, poster)
  let d = day
  while (shipBy(addDays(d, 1), poster) === ship) d = addDays(d, 1)
  return d
}

/** Minuit à Paris à la fin de ce jour, heure d'été ou d'hiver */
export function midnightAfter(day: string): number {
  const next = addDays(day, 1)
  const t = Date.parse(`${next}T00:00:00+02:00`)
  return parisDay(t) === next ? t : t + HOUR
}

/* ── Compte à rebours ── */

/** Jours, heures, minutes et secondes qui restent */
export function leftParts(end: number, now: number) {
  const ms = Math.max(0, end - now)
  return { d: Math.floor(ms / DAY), h: Math.floor((ms % DAY) / HOUR), m: Math.floor((ms % HOUR) / MINUTE), s: Math.floor((ms % MINUTE) / 1000) }
}

/** « 15 j 12 h », puis « 5 h 12 min » le dernier jour. Une vraie fin, la même pour tout le monde. */
export function leftText(end: number, now: number): string {
  const { d, h, m } = leftParts(end, now)
  if (d > 0) return `${d}\u00a0j ${h}\u00a0h`
  return h > 0 ? `${h}\u00a0h ${String(m).padStart(2, '0')}\u00a0min` : `${Math.max(1, m)}\u00a0min`
}
