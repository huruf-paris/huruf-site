import { addDays, dayText } from '@/lib/dates'

/**
 * Les moments de l'année où l'on offre, ou prépare, un mur. De vraies dates seulement.
 * Ramadan et Aïd el-Fitr : communiqué du CFCM du 16/12/2026. Fête des mères : dernier dimanche de mai.
 * À mettre à jour chaque année en novembre. Le dernier jour pour commander, en France : deux semaines avant pour
 * un tableau (expédition puis transport : 6 à 10 jours ouvrés), trois pour une affiche, imprimée à la commande (8 à 13).
 */
export interface Moment {
  id: string
  day: string
  /** On commence à en parler ce jour-là */
  from: string
  /** Sur la fiche, dans « Pourquoi maintenant ? » */
  text: string
  /** « Pour le début du Ramadan, commandez jusqu'au… » */
  lead: string
  /** « Au mur le premier soir : commandez jusqu'au… » */
  wall: string
}

const MOMENTS: Moment[] = [
  {
    id: 'ramadan',
    day: '2027-02-08',
    from: '2026-12-01',
    text: 'Le Ramadan commence. Il est déjà au mur.',
    lead: 'Pour le début du Ramadan',
    wall: 'Au mur le premier soir',
  },
  { id: 'aid', day: '2027-03-09', from: '2027-01-11', text: 'C’est l’Aïd. Il est déjà au mur.', lead: 'Pour l’Aïd', wall: 'Au mur pour l’Aïd' },
  {
    id: 'meres',
    day: '2027-05-30',
    from: '2027-04-12',
    text: 'C’est la fête des mères. Le cadeau est prêt.',
    lead: 'Pour la fête des mères',
    wall: 'Pour la fête des mères',
  },
]

const orderBefore = (m: Moment, poster?: unknown) => addDays(m.day, poster ? -21 : -14)

/** Le dernier jour pour commander et l'avoir à temps */
export const lastOrderDay = (m: Moment, poster?: unknown) => addDays(orderBefore(m, poster), -1)

/** Le prochain de ces moments pour lequel il est encore temps de commander */
export const nextMoment = (ids: string[], day: string, poster?: unknown): Moment | undefined =>
  MOMENTS.find((m) => ids.includes(m.id) && day >= m.from && day < orderBefore(m, poster))

/** Tous ceux pour lesquels il est encore temps, même si l'on n'en parle pas encore ailleurs : pour une page de cadeaux */
export const openMoments = (ids: string[], day: string, poster?: unknown) => MOMENTS.filter((m) => ids.includes(m.id) && day < orderBefore(m, poster))

/** « 24 janvier » : le dernier jour, le même sur toutes les pages (« jusqu'au 24 janvier inclus ») */
export const orderDay = (m: Moment, poster?: unknown) => dayText(lastOrderDay(m, poster))

/** Le Ramadan, puis l'Aïd dès qu'il est trop tard pour le Ramadan, puis plus rien : pour les pages du mois */
export const monthMoment = (day: string, poster?: unknown) => nextMoment(['ramadan', 'aid'], day, poster)

/** « Au mur le premier soir : commandez jusqu'au 17 janvier inclus. » */
export const untilLine = (m: Moment, poster?: unknown) => `${m.wall} : commandez jusqu’au ${orderDay(m, poster)} inclus.`

/** « Pour le début du Ramadan, commandez jusqu'au 24 janvier inclus. » */
export const orderLine = (m: Moment) => `${m.lead}, commandez jusqu’au ${orderDay(m)} inclus.`
