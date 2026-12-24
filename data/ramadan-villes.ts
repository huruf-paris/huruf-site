import data from './ramadan-heures.json'
import { minutes, NOM_METHODE, type Heures, type Methode } from './ramadan'

/**
 * Les 24 villes du calendrier du Ramadan : heures, communes voisines, vacances, mosquées.
 * Ce fichier reste sur le serveur : le navigateur ne reçoit que les heures de la ville affichée (heuresDe).
 */
export interface Ville extends Heures {
  lat: number
  lon: number
  /** Les communes à moins de 25 km : à moins d'une minute, une à deux minutes plus tôt, une à deux minutes plus tard */
  pres: string[]
  tot: string[]
  tard: string[]
}

export const VILLES = data as unknown as Ville[]
export const getVille = (slug: string) => VILLES.find((v) => v.slug === slug)

/** Ce dont la page a besoin dans le navigateur, rien de plus */
export const heuresDe = ({ slug, nom, methodes, defaut, jours, par, avant }: Ville): Heures => ({ slug, nom, methodes, defaut, jours, par, avant })

/* ── L'école : vacances d'hiver 2027 par zone (service-public.gouv.fr, F31952, lu le 24/12/2026) ── */

const ZONES: [string, string[], string][] = [
  ['A', ['lyon', 'bordeaux', 'grenoble', 'saint-etienne', 'dijon'], 'du 6e au 21e jour, reprise le lundi 1er mars'],
  ['B', ['marseille', 'avignon', 'lille', 'strasbourg', 'mulhouse', 'nice', 'toulon', 'rennes', 'nantes', 'metz', 'reims', 'rouen', 'tours', 'orleans'], 'du 13e au 28e jour, reprise le lundi 8 mars'],
  ['C', ['paris', 'toulouse', 'montpellier', 'nimes', 'perpignan'], 'du 1er au 14e jour, reprise le lundi 22 février'],
]

export function ecole(slug: string): string {
  const z = ZONES.find(([, villes]) => villes.includes(slug))!
  return `Vacances d’hiver ${z[2]} (zone ${z[0]})`
}

/* ── Les mosquées ── */

export interface Mosquee {
  /** Avec son article : « la Grande Mosquée de Lille » */
  nom: string
  /** L'heure de son Fajr le 8 février 2027, relevée le 24/12/2026 */
  fajr?: string
  /** La feuille à choisir : la plus proche de ses heures pendant le mois */
  feuille: Methode
  /** Comment elle compte, ou ce qu'il est utile de savoir */
  dit: string
  /** La page où ses heures se lisent : la sienne, ou celle de l'annuaire où elle les publie */
  lien: string
  /** Son site, quand ses heures se lisent ailleurs */
  site?: string
}

const annuaire = (page: string) => `https://www.mosquee-proche.com/mosquee/${page}/`

/** Mesures et sources : agents/rapports/recherche-horaires-mosquees.md. À relire fin janvier, puis la veille du Ramadan. */
export const MOSQUEES: Record<string, Mosquee[]> = {
  paris: [
    { nom: 'la Grande Mosquée de Paris', fajr: '06:34', feuille: 16, dit: 'Ses heures ne suivent pas un degré fixe. Elle publie son calendrier juste avant le mois : en 2026, c’était la veille.', lien: 'https://www.grandemosqueedeparis.fr/horaire-des-prieres-paris' },
    { nom: 'la mosquée Al-Ihsan, à Argenteuil', fajr: '06:34', feuille: 16, dit: 'Les mêmes heures que la Grande Mosquée de Paris.', lien: annuaire('al-ihsan-argenteuil/830') },
    { nom: 'la mosquée d’Évry-Courcouronnes', fajr: '06:41', feuille: 15, dit: 'Elle compte 90 minutes avant le lever du soleil.', lien: annuaire('mosquee-evry/355') },
    { nom: 'la mosquée Sahaba, à Créteil', fajr: '06:55', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 4 à 6 minutes de précaution.', lien: annuaire('mosquee-sahaba-creteil/375') },
  ],
  lyon: [{ nom: 'la Grande Mosquée de Lyon', fajr: '06:33', feuille: 15, dit: 'Ses heures correspondent à 14 ou 15 degrés. La mosquée Rawda, dans le 9e, affiche le même Fajr.', lien: annuaire('grande-mosquee-de-lyon-lyon-69008-france/2240'), site: 'https://mosquee-lyon.org/horaires-de-priere/' }],
  marseille: [
    { nom: 'la mosquée Ali Hacene-Blidi, dans le 3e', fajr: '06:26', feuille: 15, dit: 'Ses heures correspondent à 15 degrés. Pour l’iftar, elle prend le coucher du soleil sans rien ajouter : trois minutes avant notre feuille.', lien: annuaire('la-grande-mosquee-ali-hacene-blidi-marseille-13003-france/25482') },
    { nom: 'la mosquée du 140, rue Félix-Pyat', fajr: '06:26', feuille: 15, dit: 'Ses heures correspondent à 15 degrés. Le soir, elle ajoute 3 minutes au coucher du soleil, comme nous.', lien: annuaire('mosquee-acfp-marseille-13015-france/3486') },
    { nom: 'la mosquée Mariam, dans le 15e', fajr: '06:37', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 6 minutes de précaution.', lien: annuaire('mosquee-mariam-marseille-13015-france/5609') },
  ],
  toulouse: [{ nom: 'la mosquée du Mirail', feuille: 15, dit: 'Elle explique son choix sur son site : 15 degrés le matin, et 5 minutes ajoutées au coucher du soleil. Son iftar est donc environ deux minutes après le nôtre.', lien: 'https://www.mosquee-mirail-toulouse.fr/horaires-de-prieres-toulouse-et-environs/' }],
  lille: [{ nom: 'la Grande Mosquée de Lille, à Lille-Sud', fajr: '06:55', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 5 minutes de précaution.', lien: annuaire('grande-mosquee-de-lille-lille-59000-france/25477'), site: 'https://mosqueedelille.fr/' }],
  strasbourg: [{ nom: 'la Grande Mosquée de Strasbourg', fajr: '06:02', feuille: 18, dit: 'Ses heures correspondent à 18 degrés. Le soir, elle ajoute environ 6 minutes au coucher du soleil : son iftar est environ trois minutes après le nôtre.', lien: annuaire('lagms/25603'), site: 'https://www.mosquee-strasbourg.com/horaires/' }],
  nice: [{ nom: 'la mosquée En-Nour', fajr: '06:30', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 6 minutes de précaution. Son iftar est une à deux minutes après le nôtre.', lien: annuaire('ennour-nice/577'), site: 'https://mosqueeennournice.com/' }],
  bordeaux: [{ nom: 'la mosquée de Bordeaux, rue Jules-Guesde', fajr: '07:04', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 4 à 5 minutes de précaution.', lien: annuaire('la-grande-mosquee-de-bordeaux-bordeaux-33800-france/25452'), site: 'https://fmg33.fr/' }],
  montpellier: [{ nom: 'la mosquée Averroès', fajr: '06:46', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 4 minutes de précaution.', lien: annuaire('mosquee-averroes-montpellier-34000-france/3525') }],
  rennes: [{ nom: 'la mosquée du centre Avicenne', fajr: '07:11', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 4 à 5 minutes de précaution.', lien: annuaire('cciavicenne-rennes/546') }],
  nantes: [{ nom: 'la Grande Mosquée de Nantes', fajr: '07:09', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 5 minutes de précaution.', lien: annuaire('mosquee-assalam-nantes-2/370') }],
  grenoble: [{ nom: 'la mosquée de Teisseire', fajr: '06:39', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 4 à 5 minutes de précaution. Elle prie le Dhuhr à 13:00 tous les jours.', lien: annuaire('m-teisseire-grenoble/475') }],
  metz: [
    { nom: 'la mosquée Amitié, rue du Général-Metman', fajr: '06:08', feuille: 18, dit: 'Ses heures correspondent à 18 degrés. Son iftar est une à deux minutes après le nôtre.', lien: annuaire('272/mosquee-amitie-metz'), site: 'https://www.mosquee-amitie.fr/' },
    { nom: 'la future Grande Mosquée de Metz', fajr: '06:04', feuille: 18, dit: 'Elle est encore en construction, mais l’annuaire publie déjà ses heures : 18 degrés, avec 4 à 5 minutes de précaution. Pour la suivre, arrêtez de manger à l’Imsak de la feuille à 18°.', lien: annuaire('grande-mosquee-de-metz-metz/226'), site: 'https://mosqueemetz.fr/' },
  ],
  tours: [{ nom: 'la Grande Mosquée de Tours', fajr: '06:30', feuille: 18, dit: 'Ses heures tournent autour de 18 degrés. Son calendrier 2027 est déjà sur son site : il place le premier jour au 9 février, un jour après la date du CFCM.', lien: 'http://www.mosquee-de-tours.fr/index.php' }],
  mulhouse: [{ nom: 'la mosquée An-Nour', fajr: '06:35', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 4 à 5 minutes de précaution.', lien: annuaire('annour-mulhouse/793'), site: 'https://centre-annour.fr/' }],
  reims: [{ nom: 'la Grande Mosquée de Reims', fajr: '06:50', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 4 à 5 minutes de précaution.', lien: annuaire('la-grande-mosquee-de-reims-reims-51100-france/25699') }],
  nimes: [{ nom: 'la mosquée Lumière et Piété', fajr: '06:39', feuille: 12, dit: 'Ses heures tombent entre 13 et 14 degrés.', lien: annuaire('nour-nimes/856'), site: 'https://mosquee-lumiere-piete.fr/' }],
  perpignan: [{ nom: 'la Grande Mosquée de Perpignan', fajr: '06:47', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 5 minutes de précaution.', lien: annuaire('grande-mosquee-perpignan/30') }],
  'saint-etienne': [
    { nom: 'la Grande Mosquée Mohammed VI', feuille: 15, dit: 'En 2026, son calendrier mettait l’Imsak à 18 degrés, comme cette feuille, et le Fajr dix minutes après. Celui de 2027 n’est pas encore sorti.', lien: 'https://www.lagmse.org/ramadan-2026' },
    { nom: 'la mosquée Imam Malik', fajr: '06:25', feuille: 15, dit: 'Ses heures correspondent à 16 degrés environ.', lien: annuaire('mosquee-imam-malik-saint-etienne-42000-france-1/3526') },
  ],
  avignon: [
    { nom: 'la mosquée La Tolérance, avenue de la Croix', fajr: '06:40', feuille: 12, dit: 'Elle compte 70 minutes avant le lever du soleil.', lien: annuaire('la-grande-mosquee-de-la-croix-avignon-84000-france/25662') },
    { nom: 'la mosquée Noure Imam-Malik', fajr: '06:39', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 7 minutes de précaution.', lien: annuaire('mosquee-noure-imam-malik-avignon-84000-france/4356') },
    { nom: 'la mosquée Essouna, chemin de Lopy', fajr: '06:30', feuille: 15, dit: 'Ses heures correspondent à 15 degrés : le matin, elle commence environ dix minutes avant les deux autres.', lien: annuaire('mosquee-essouna-avignon-84000-france/25574') },
  ],
  rouen: [{ nom: 'la Grande Mosquée El Kaouthar', fajr: '07:01', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 5 minutes de précaution.', lien: annuaire('elkaouthar-rouen/215') }],
  toulon: [
    { nom: 'la mosquée de la Ligue des Musulmans du Var', fajr: '06:36', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 5 à 6 minutes de précaution.', lien: annuaire('mosquee-lmv-toulon/2242') },
    { nom: 'la mosquée El-Imene, à l’est de la ville', fajr: '06:35', feuille: 12, dit: 'La même façon de compter. Elle prie l’Isha 90 minutes après le Maghrib, environ 25 minutes après notre feuille.', lien: annuaire('mosquee-el-imen-toulon/2178') },
    { nom: 'la mosquée du Pont-du-Las', fajr: '06:36', feuille: 12, dit: 'Ses heures correspondent à 12 degrés, avec 4 à 5 minutes de précaution. Elle prie le Dhuhr à 13:00 tous les jours.', lien: annuaire('pont-du-las-toulon/779') },
  ],
  dijon: [{ nom: 'la mosquée An-Nour', fajr: '06:30', feuille: 15, dit: 'Ses heures correspondent à 15 degrés.', lien: annuaire('masjid-an-nour/84'), site: 'https://www.mosqueeannour.fr/horaires-de-prieres-dijon/' }],
  orleans: [
    { nom: 'la mosquée Annasr, à La Source', fajr: '06:46', feuille: 15, dit: 'Elle compte 90 minutes avant le lever du soleil : la feuille à 15° est la plus proche pendant tout le Ramadan.', lien: annuaire('mosquee-annasr-orleans/455') },
    { nom: 'la Grande Mosquée Annour, à La Source', feuille: 15, dit: 'Ses heures correspondent à 14 degrés environ : quelques minutes après la feuille à 15°. Son site affiche les heures de la semaine.', lien: 'https://mosquee-orleans-sud.com/horaires-de-prieres' },
  ],
}

/** Combien de mosquées ont été relevées : le nombre écrit dans les pages suit la liste */
export const MOSQUEES_LUES = Object.values(MOSQUEES).flat().length

export const cap = (t: string) => t[0].toUpperCase() + t.slice(1)

/** Le nom d'une feuille dans une phrase : « la feuille à 12° » */
export const feuilleDe = (m: Methode) => (m === 16 ? 'la feuille « Grande Mosquée »' : `la feuille à ${NOM_METHODE[m]}`)

/** Notre Fajr du premier jour pour cette feuille */
const notre = (v: Ville, m: Methode) => `${v.par[m]![0].slice(5, 7)}:${v.par[m]![0].slice(7, 9)}`

/** « Le 8 février, son Fajr est à 06:55, la même minute que la feuille à 12°. » */
export function comparer(v: Ville, x: Mosquee): string {
  if (!x.fajr) return `Choisissez ${feuilleDe(x.feuille)}.`
  const d = minutes(x.fajr) - minutes(notre(v, x.feuille))
  const n = Math.abs(d)
  const ecart = d === 0 ? 'la même minute que' : `${n} minute${n > 1 ? 's' : ''} ${d < 0 ? 'avant' : 'après'}`
  return `Le 8 février, son Fajr est à ${x.fajr}, ${ecart} ${feuilleDe(x.feuille)}.`
}

/** Pourquoi ce choix-là est proposé au départ dans cette ville */
export function depart(v: Ville): string {
  const fin = 'Vous ne savez pas ? Gardez ce choix, et arrêtez de manger à l’Imsak.'
  if (v.defaut === 16) return `Au départ : la règle suivie par la Grande Mosquée de Paris en 2026. ${fin}`
  const x = (MOSQUEES[v.slug] ?? []).find((m) => m.feuille === v.defaut)
  return `Au départ : ${NOM_METHODE[v.defaut]}, au plus près ${x ? `de ${x.nom}` : 'de la plupart des mosquées'}. ${fin}`
}
