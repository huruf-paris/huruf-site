/**
 * Ce que le panier propose, une seule chose à la fois :
 * 1. les articles du panier existent en lot : on passe au lot (moins cher, ou une pièce de plus) ;
 * 2. un seul article au panier : celui qui va avec, au prix qu'il coûte vraiment en plus. Pour une
 *    affiche, c'est le plus petit lot qui la contient, dans la même taille.
 * Au-delà, le panier ne propose plus rien : on laisse commander.
 * Tableaux et affiches ne se mélangent jamais dans une proposition.
 */
import type { CartItem } from '@/context/CartContext'
import { shownAffiches } from '@/data/affiches'
import { defaultFormat, listedProducts, priceOf, type Format, type Product } from '@/data/products'
import { pairOf, partnerIn } from '@/data/pairs'
import { totalsOf } from './aov'

const round = (n: number) => Math.round(n * 100) / 100
const line = (product: Product, now: number, format: Format = defaultFormat(product)): CartItem => ({
  product,
  format,
  quantity: 1,
  unitPrice: priceOf(product, now, format),
  frameColor: '',
})

/** Ce que coûtent vraiment ces articles en plus, remise recalculée sur tout le panier */
export const extraCost = (items: CartItem[], add: Product[], now: number, format?: Format) =>
  round(totalsOf([...items, ...add.map((p) => line(p, now, format))], now).total - totalsOf(items, now).total)

/** Le même calcul quand ce lot prend la place d'articles du panier qu'il contient déjà */
export function swapCost(items: CartItem[], from: CartItem[], lot: Product, now: number, format: Format = defaultFormat(lot)) {
  const rest = items.map((i) => (from.includes(i) ? { ...i, quantity: i.quantity - 1 } : i)).filter((i) => i.quantity > 0)
  return round(totalsOf([...rest, line(lot, now, format)], now).total - totalsOf(items, now).total)
}

export type CartOffer =
  | { kind: 'lot'; lot: Product; from: CartItem[]; frameColor: string; format: Format; more: number; delta: number }
  | { kind: 'add'; product: Product; beside: Product; text: string; frameColor: string; delta: number }

/** Les articles du panier que ce lot contient déjà (un duo peut faire partie d'un trio), sans compter deux fois */
export function partsOf(lot: Product, items: CartItem[]) {
  const taken = new Set<string>()
  const ids = (i: CartItem) => i.product.contains ?? [i.product.id]
  const from = [...items]
    .sort((a, b) => ids(b).length - ids(a).length)
    .filter((i) => {
      if (i.product.id === lot.id) return false
      if (!ids(i).every((x) => lot.contains!.includes(x) && !taken.has(x))) return false
      ids(i).forEach((x) => taken.add(x))
      return true
    })
  return { from, pieces: taken.size }
}

export function cartOffer(items: CartItem[], now: number): CartOffer | null {
  if (!items.length) return null
  const { count } = totalsOf(items, now)

  const lots: Extract<CartOffer, { kind: 'lot' }>[] = []
  for (const lot of [...listedProducts(), ...shownAffiches()]) {
    if (!lot.contains || !lot.bundleSize) continue
    const { from, pieces } = partsOf(lot, items)
    if (pieces < (lot.poster && count === 1 ? 1 : 2)) continue
    const { frameColor, format } = from[0]
    if (from.some((i) => i.frameColor !== frameColor || i.format !== format)) continue
    const delta = swapCost(items, from, lot, now, format)
    const more = lot.bundleSize - pieces
    if (more > 0 || delta < 0) lots.push({ kind: 'lot', lot, from, frameColor, format, more, delta })
  }
  if (lots.length) return lots.sort((a, b) => a.delta - b.delta)[0]

  if (count !== 1) return null
  const only = items[0]
  const pair = pairOf(only.product, now)
  if (!pair) return null
  const product = partnerIn(pair, only.product)
  return {
    kind: 'add',
    product,
    beside: only.product,
    text: pair.line,
    frameColor: only.frameColor,
    delta: extraCost(items, [product], now),
  }
}
