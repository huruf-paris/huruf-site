import { addDays } from '@/lib/dates'

/**
 * Le Ramadan de l'année : pages /ramadan et /calendrier-ramadan/<ville>.
 * Les heures de chaque ville sont dans data/ramadan-villes.ts, qui reste sur le serveur : ce fichier-ci va aussi dans le navigateur.
 * À refaire chaque année en novembre, avec les dates du CFCM.
 */
export const RAMADAN = {
  path: '/ramadan',
  year: 2027,
  first: '2027-02-08',
  last: '2027-03-08',
  aid: '2027-03-09',
  days: 29,
  /** L'annonce des dates par le CFCM, le 16/12/2026 */
  source: 'https://cfcm-officiel.fr/communique-le-premier-jour-de-ramadan-1448-2027-estlundi-8-fevrier-2027/',
  /** Le premier jour de Ville.avant */
  before: '2026-12-24',
}

/**
 * La façon de compter le Fajr. 18, 15 et 12 : les degrés du Soleil sous l'horizon (12 avec cinq minutes de précaution, l'usage
 * des mosquées qui le suivent). 16 : la règle du tableau 2026 de la Grande Mosquée de Paris, sans degré fixe, à Paris seulement.
 */
export type Methode = 18 | 16 | 15 | 12
export const NOM_METHODE: Record<Methode, string> = { 18: '18°', 16: 'Grande Mosquée', 15: '15°', 12: '12°' }

/** Les heures d'une ville, en textes serrés : voir calligraphie/calendrier/villes/pour_le_site.py */
export interface Heures {
  slug: string
  nom: string
  methodes: Methode[]
  /** Celle de la grande mosquée de la ville quand nous l'avons mesurée, sinon 15° */
  defaut: Methode
  jours: string[]
  par: Partial<Record<Methode, string[]>>
  avant: string[]
}

export interface Jour {
  day: string
  imsak: string
  fajr: string
  lever: string
  dhuhr: string
  asr: string
  iftar: string
  isha: string
}

const hm = (s: string) => `${s.slice(0, 2)}:${s.slice(2)}`

/** Les trente jours d'une ville : le trentième est celui de l'Aïd, d'après le CFCM */
export function joursDe(v: Pick<Heures, 'jours' | 'par' | 'defaut'>, m: Methode = v.defaut): Jour[] {
  return v.jours.map((line, i) => {
    const [lever, dhuhr, asr, iftar] = line.split(' ').map(hm)
    const [imsak, fajr, isha] = v.par[m]![i].split(' ').map(hm)
    return { day: addDays(RAMADAN.first, i), imsak, fajr, lever, dhuhr, asr, iftar, isha }
  })
}

/** Le nombre de nuits entre deux jours */
export function nights(a: string, b: string) {
  let n = 0
  for (let d = a; d < b; d = addDays(d, 1)) n++
  return n
}

/** L'heure du Fajr ce jour-là, pour chaque façon de compter : de décembre à l'Aïd, puis plus rien */
export function fajrDuJour(v: Heures, day: string): string[] | null {
  if (day < RAMADAN.before || day > RAMADAN.aid) return null
  if (day < RAMADAN.first) return v.avant[nights(RAMADAN.before, day)]?.split(' ').map(hm) ?? null
  const i = nights(RAMADAN.first, day)
  return v.methodes.map((m) => hm(v.par[m]![i].split(' ')[1]))
}

export const minutes = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3))

/** « 11 h 37 » */
export const duree = (de: string, a: string) => {
  const m = minutes(a) - minutes(de)
  return `${Math.floor(m / 60)}\u00a0h\u00a0${String(m % 60).padStart(2, '0')}`
}

/** « d’Avignon », « de Paris » */
export const deVille = (nom: string) => (/^[AEIOUYÉÈ]/.test(nom) ? `d’${nom}` : `de ${nom}`)

export const villePath = (v: { slug: string }) => `/calendrier-ramadan/${v.slug}`

/** Les fichiers d'une ville, pour une façon de compter le Fajr */
export const fichiers = (slug: string, m: Methode) => {
  const base = `/calendriers/${slug}/calendrier-ramadan-${RAMADAN.year}-${slug}-${m}`
  return { pdf: `${base}.pdf`, vue: `${base}.webp`, petite: `${base}-750.webp`, telephone: `${base}-telephone.jpg`, partage: `/calendriers/${slug}/partage.jpg` }
}
