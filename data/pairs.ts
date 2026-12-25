import { findProduct } from './catalog'
import { defaultFormat, listedProducts, photoFor, priceOf, products, type Format, type Product, type Wood } from './products'
import { priceNow, totalsOf } from '@/lib/aov'

/**
 * Deux articles qui vont ensemble. Rien de nouveau au catalogue, aucun nouveau prix : un appui met les deux
 * au panier, et la remise dès 2 articles fait le reste (lib/aov.ts).
 *
 * Ne jamais écrire « souvent achetés ensemble » : nous n'avons pas ces chiffres.
 */
export interface Pair {
  id: string
  ids: [string, string]
  /** Ce que les deux disent ensemble */
  title: string
  /** Pour qui, ou pour quel mur */
  line: string
  /** Section de la page « Idées cadeaux » qui montre ce duo. Il est alors présenté aussi avec les lots. */
  idea?: string
}

const PAIRS: Pair[] = [
  {
    id: 'hubb-sabr',
    ids: ['hubb', 'sabr'],
    title: 'L’amour et la patience',
    line: 'Ce que l’on souhaite à deux mariés.',
    idea: 'mariage',
  },
  {
    id: 'hubb-hulm',
    ids: ['hubb', 'hulm'],
    title: 'L’amour et le rêve',
    line: 'Dans la chambre d’un enfant.',
    idea: 'naissance',
  },
  {
    id: 'sabr-hulm',
    ids: ['sabr', 'hulm'],
    title: 'La patience et le rêve',
    line: 'Au-dessus d’un bureau, pour les longues soirées.',
    idea: 'etudes',
  },
  { id: 'salam-hubb', ids: ['salam', 'hubb'], title: 'La paix et l’amour', line: 'La paix dans l’entrée, l’amour dans le salon.' },
  {
    id: 'dores',
    ids: ['bismillah-dore', 'subhanallah'],
    title: 'Bismillah et Subhanallah',
    line: 'Le même fond pêche, côte à côte.',
  },
  {
    id: 'dores-akbar',
    ids: ['allah-akbar-dore', 'bismillah-dore'],
    title: 'Allahu Akbar et Bismillah',
    line: 'Le même fond pêche, sur le même mur.',
  },
  {
    id: 'aquarelles',
    ids: ['bismillah-aquarelle', 'subhanallah-aquarelle'],
    title: 'Bismillah et Subhanallah',
    line: 'Les mêmes tons d’aquarelle, côte à côte.',
  },
  {
    id: 'aquarelles-akbar',
    ids: ['allah-akbar-sombre', 'bismillah-aquarelle'],
    title: 'Allahu Akbar et Bismillah',
    line: 'Les mêmes tons d’aquarelle, sur le même mur.',
  },
  {
    id: 'trio-hulm',
    ids: ['trio-chukr-sabr-hubb', 'hulm'],
    title: 'Le trio et le rêve',
    line: 'Le trio au salon, le rêve dans une chambre.',
  },
  { id: 'trio-dore-salam', ids: ['trio-bismillah', 'salam'], title: 'Le trio et la paix', line: 'Le trio au salon, la paix dans l’entrée.' },
  { id: 'trio-aqua-salam', ids: ['trio-aquarelle', 'salam'], title: 'Le trio et la paix', line: 'Le trio au salon, la paix dans l’entrée.' },
]

/** Sur chaque fiche, une seule proposition. Le duo déjà vendu en lot n'en a pas : sa suite est le trio. */
const PAIR_OF: Record<string, string> = {
  sabr: 'hubb-sabr',
  hubb: 'hubb-sabr',
  hulm: 'sabr-hulm',
  salam: 'salam-hubb',
  'bismillah-dore': 'dores',
  subhanallah: 'dores',
  'allah-akbar-dore': 'dores-akbar',
  'bismillah-aquarelle': 'aquarelles',
  'subhanallah-aquarelle': 'aquarelles',
  'allah-akbar-sombre': 'aquarelles-akbar',
  'trio-chukr-sabr-hubb': 'trio-hulm',
  'trio-bismillah': 'trio-dore-salam',
  'trio-aquarelle': 'trio-aqua-salam',
}

const inStock = (id: string) => products.find((p) => p.id === id && !p.outOfStock)

export interface ReadyPair extends Pair {
  products: [Product, Product]
  /** Les deux ensemble, remise du moment comprise (même calcul que le panier) */
  price: number
  /** Les mêmes au prix habituel : le prix barré */
  was: number
  /** Nombre de tableaux (un lot en compte 2 ou 3) */
  pieces: number
  /** Le même duo vendu en lot, seulement s'il coûte moins cher : c'est alors lui qu'on ajoute */
  lot?: Product
}

/** Une paire prête à vendre, ou rien si l'un des deux manque. */
export function getPair(id: string, now: number): ReadyPair | undefined {
  const pair = PAIRS.find((x) => x.id === id)
  const a = pair && inStock(pair.ids[0])
  const b = pair && inStock(pair.ids[1])
  if (!pair || !a || !b) return undefined
  const two = totalsOf([a, b].map((p) => ({ unitPrice: priceOf(p, now), quantity: 1 })), now)
  const lot = listedProducts().find(
    (l) => l.contains?.length === 2 && l.bundleSize === 2 && pair.ids.every((x) => l.contains!.includes(x)) && priceNow(priceOf(l, now), now).now < two.total
  )
  return {
    ...pair,
    products: [a, b],
    price: lot ? priceNow(priceOf(lot, now), now).now : two.total,
    was: lot ? priceNow(priceOf(lot, now), now).was : two.was,
    pieces: (a.bundleSize ?? 1) + (b.bundleSize ?? 1),
    lot,
  }
}

export const pairOf = (p: Product, now: number) => (PAIR_OF[p.id] ? getPair(PAIR_OF[p.id], now) : undefined)

/** L'autre tableau de la paire */
export const partnerIn = (pair: ReadyPair, p: Product) => (pair.products[0].id === p.id ? pair.products[1] : pair.products[0])

/** Les duos qui ont leur idée cadeau : montrés avec les lots, dans la boutique et sur l'accueil */
export const shownDuos = (now: number): ReadyPair[] => PAIRS.filter((x) => x.idea).flatMap((x) => getPair(x.id, now) ?? [])

/**
 * Les photos de ce que l'on reçoit (components/Photos.tsx). Un seul article : sa photo. Deux tableaux :
 * leurs deux photos côte à côte. Avec un trio, trop large pour une moitié, ou avec deux affiches, qui
 * seraient coupées : la photo de l'autre seulement.
 */
export function photosOf(list: Product[], wood: Wood, other?: Product): string[] {
  if (list.length === 2 && list.every((p) => !p.isBundle && !p.poster)) return list.map((p) => photoFor(p, wood))
  return [photoFor((list.length > 1 && other) || list[0], wood)]
}

/** Le trio en stock qui contient ce tableau (ou ce duo) */
export const trioWith = (p: Product): Product | undefined => {
  const ids = p.contains ?? [p.id]
  return listedProducts().find((l) => l.id !== p.id && l.bundleSize === 3 && ids.every((x) => l.contains?.includes(x)))
}

/**
 * Le contenu d'un lot, avec le prix de chaque tableau vendu seul : affichage obligatoire
 * (service-public.gouv.fr, fiche F34344). L'économie se compte sur les mêmes tableaux pris
 * séparément AVEC leur remise du moment. Quand il n'y en a pas, on n'en parle pas.
 */
export function lotContent(lot: Product, now: number, format: Format = defaultFormat(lot)) {
  const parts = (lot.contains ?? []).flatMap((id) => findProduct(id) ?? [])
  const apart = totalsOf(parts.map((p) => ({ product: p, unitPrice: priceOf(p, now, format), quantity: 1 })), now).total
  const whole = parts.length > 0 && parts.length === lot.bundleSize
  const price = priceNow(priceOf(lot, now, format), now, lot).now
  return { parts, apart, saving: whole ? Math.max(0, Math.round((apart - price) * 100) / 100) : 0 }
}

/** Prix d'un tableau dans un lot */
export const perPiece = (price: number, pieces: number) => Math.round(Math.round(price * 100) / pieces) / 100
