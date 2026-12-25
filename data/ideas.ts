import { getAffiche } from './affiches'
import { priceOf, products, type Product, type Wood } from './products'
import { getPair, photosOf, type ReadyPair } from './pairs'
import { nextMoment, openMoments, orderLine } from './moments'
import { priceNow } from '@/lib/aov'
import { parisDay } from '@/lib/dates'

/**
 * « À qui pensez-vous ? » : on part de la personne et du moment, le tableau vient après. Accueil, page
 * /idees-cadeaux, et une page par idée (ses conseils sont dans data/cadeaux.ts).
 * Les textes ne promettent aucun effet, et ne disent rien de l'emballage.
 */
export interface Idea {
  id: string
  title: string
  /** Onglet en haut de la page des idées */
  tab: string
  /** Carte de l'accueil : une ligne */
  line: string
  /** Page des idées : deux ou trois phrases */
  text: string
  /** Un duo (data/pairs.ts) ou un article du catalogue */
  pair?: string
  product?: string
  /** Les affiches sans cadre de la même idée : un simple lien sous le tableau, jamais mélangées avec lui */
  posters?: string[]
  /** Moments de l'année (data/moments.ts) : la date limite pour commander s'affiche, puis s'efface d'elle-même */
  moments?: string[]
}

/**
 * Ce que l'on montre en premier, selon la date. Ramadan le 8 février 2027, Aïd el-Fitr le 9 mars
 * (communiqué du CFCM du 16/12/2026). Mariages : deux sur trois ont lieu de mai à septembre (INSEE).
 * À mettre à jour chaque année en novembre.
 */
const SEASONS: { from: string; until: string; first: string[] }[] = [
  { from: '2026-12-01', until: '2027-01-10', first: ['parents', 'ramadan-aid'] },
  { from: '2027-01-10', until: '2027-03-09', first: ['ramadan-aid', 'parents'] },
  { from: '2027-04-01', until: '2027-10-01', first: ['mariage', 'omra'] },
]

const IDEAS: Idea[] = [
  {
    id: 'parents',
    title: 'À vos parents',
    tab: 'Parents',
    line: 'Merci, pour la patience et l’amour.',
    text: 'On les remercie rarement avec des mots. Chukr, Sabr et Hubb : la gratitude, la patience et l’amour, en trois tableaux assortis pour le mur du salon.',
    product: 'trio-chukr-sabr-hubb',
    posters: ['alhamdulillah', 'doua'],
  },
  {
    id: 'mariage',
    title: 'À deux mariés',
    tab: 'Mariage',
    line: 'L’amour, et la patience.',
    text: 'Hubb, l’amour, et Sabr, la patience. Les deux mots que l’on souhaite à ceux qui commencent une vie ensemble.',
    pair: 'hubb-sabr',
    posters: ['waw', 'duo-hubb-rahma'],
  },
  {
    id: 'naissance',
    title: 'Pour une naissance',
    tab: 'Naissance',
    line: 'L’amour et le rêve, dans sa chambre.',
    text: 'Les petits vêtements ne vont plus au bout de trois mois. Hubb, l’amour, et Hulm, le rêve, restent au mur de la chambre.',
    pair: 'hubb-hulm',
    posters: ['nour'],
  },
  {
    id: 'maison',
    title: 'Pour une nouvelle maison',
    tab: 'Crémaillère',
    line: 'La paix, dès la porte d’entrée.',
    text: 'Des cartons dans le couloir et des murs encore vides. Salam, la paix, est le premier mot que l’on se dit en ouvrant la porte.',
    product: 'salam',
    posters: ['darna', 'ahlan-wa-sahlan'],
  },
  {
    id: 'ramadan-aid',
    title: 'Pour le Ramadan et l’Aïd',
    tab: 'Ramadan et Aïd',
    line: 'Le mur du salon, prêt à recevoir.',
    text: 'On prépare la maison, la table, les proches arrivent. Bismillah, Subhanallah et Allahu Akbar : trois tableaux aux tons d’aquarelle, déjà assortis.',
    product: 'trio-aquarelle',
    posters: ['ramadan', 'alhamdulillah-nuit'],
    moments: ['ramadan', 'aid'],
  },
  {
    id: 'moment-difficile',
    title: 'Dans un moment difficile',
    tab: 'Moment difficile',
    line: 'Sabr, quand on ne sait pas quoi dire.',
    text: 'Une maladie, un deuil, une longue attente : on ne trouve pas toujours les mots. Sabr veut dire la patience. L’offrir, c’est dire que l’on est là.',
    product: 'sabr',
    posters: ['yusr', 'hasbunallah'],
  },
  {
    id: 'omra',
    title: 'Au retour de la Omra',
    tab: 'Omra et Hajj',
    line: 'Les mots du voyage, à la maison.',
    text: 'On accueille un proche qui rentre de La Mecque, de la Omra ou du Hajj. Allahu Akbar, « Dieu est le plus grand » : des mots répétés là-bas, à garder ici sous les yeux.',
    product: 'allah-akbar-dore',
    posters: ['makkah'],
  },
  {
    id: 'etudes',
    title: 'Pendant les études',
    tab: 'Études',
    line: 'La patience et le rêve, face au bureau.',
    text: 'Sabr, la patience, pour les soirs de révision. Hulm, le rêve, pour se souvenir pourquoi.',
    pair: 'sabr-hulm',
    posters: ['tawfiq', 'kun-fayakun'],
  },
]

export interface ReadyIdea extends Omit<Idea, 'posters'> {
  posters: Product[]
  products: Product[]
  /** Noms des tableaux : « Hubb et Sabr » */
  names: string
  price: number
  /** Prix habituel, barré pendant une offre */
  was: number
  pieces: number
  duo?: ReadyPair
  /** « Pour l'Aïd, commandez jusqu'au… », tant que la date n'est pas passée */
  order?: string
  /** La même ligne pour chaque moment qui vient encore : sur la page de l'idée */
  orders: string[]
}

const ready = (idea: Idea, day: string, now: number): ReadyIdea | undefined => {
  const moment = idea.moments && nextMoment(idea.moments, day)
  const order = moment && orderLine(moment)
  const orders = openMoments(idea.moments ?? [], day).map(orderLine)
  const posters = (idea.posters ?? []).flatMap((slug) => getAffiche(slug) ?? [])
  if (idea.pair) {
    const duo = getPair(idea.pair, now)
    return duo && { ...idea, posters, order, orders, duo, products: duo.products, names: duo.products.map((p) => p.name).join(' et '), price: duo.price, was: duo.was, pieces: duo.pieces }
  }
  const p = products.find((x) => x.id === idea.product && !x.outOfStock)
  if (!p) return undefined
  const { now: price, was } = priceNow(priceOf(p, now), now)
  return { ...idea, posters, order, orders, products: [p], names: p.name, price, was, pieces: p.bundleSize ?? 1 }
}

/** Les idées dont les tableaux sont en stock, la saison d'abord. */
export function readyIdeas(now: number): ReadyIdea[] {
  const day = parisDay(now)
  const first = SEASONS.find((s) => day >= s.from && day < s.until)?.first ?? []
  const rank = (i: Idea) => (first.includes(i.id) ? first.indexOf(i.id) : first.length)
  return [...IDEAS].sort((a, b) => rank(a) - rank(b)).flatMap((i) => ready(i, day, now) ?? [])
}

export const ideaPhotos = (i: ReadyIdea, wood: Wood) => photosOf(i.duo?.lot ? [i.duo.lot] : i.products, wood)

/** Où mène la carte de l'accueil : la page de l'idée, avec le tableau, les conseils et les mots pour la carte (data/cadeaux.ts) */
export const ideaHref = (i: ReadyIdea) => `/idees-cadeaux/${i.id}`

/** Pour passer d'une idée à l'autre */
export const IDEA_TABS = IDEAS.map(({ id, tab }) => ({ id, tab }))
