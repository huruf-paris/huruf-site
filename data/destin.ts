import { addDays } from '@/lib/dates'
import { joursDe, minutes, RAMADAN, type Heures } from './ramadan'

/**
 * La nuit du destin : les dernières nuits du Ramadan, de la 21e à la dernière.
 * La nuit vient avant le jour : la 27e commence à l'iftar du 26e jour et finit au Fajr du 27e.
 */
export interface Nuit {
  n: number
  soir: string
  matin: string
  debut: string
  /** Le début du dernier tiers, entre l'iftar et le Fajr */
  tiers: string
  fin: string
}

/** Une ville pour le navigateur : ses iftars et ses Fajr, en un seul texte */
export interface VilleNuits {
  slug: string
  nom: string
  heures: string
}

const PREMIERE = 21
const hm = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

export function serre(v: Heures): VilleNuits {
  const j = joursDe(v)
  const heures = Array.from({ length: RAMADAN.days - PREMIERE + 1 }, (_, i) => `${j[PREMIERE + i - 2].iftar} ${j[PREMIERE + i - 1].fajr}`)
  return { slug: v.slug, nom: v.nom, heures: heures.join(',') }
}

export const nuitsDe = (v: VilleNuits): Nuit[] =>
  v.heures.split(',').map((h, i) => {
    const [debut, fin] = h.split(' ')
    const n = PREMIERE + i
    const longueur = minutes(fin) + 1440 - minutes(debut)
    return { n, soir: addDays(RAMADAN.first, n - 2), matin: addDays(RAMADAN.first, n - 1), debut, tiers: hm(minutes(debut) + Math.round((longueur * 2) / 3)), fin }
  })

/** L'instant d'une heure de Paris : tout le Ramadan 2027 est en heure d'hiver */
export const instant = (day: string, h: string) => Date.parse(`${day}T${h}:00+01:00`)
