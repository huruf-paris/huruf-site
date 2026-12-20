'use client'

import { useNow } from '../NowProvider'
import { useAdd, type Variant } from '../useAdd'
import { allOf, kind, type Option } from './options'
import { lineKey, useCart } from '@/context/CartContext'
import { eur } from '@/lib/format'
import { extraCost, partsOf, swapCost } from '@/lib/offers'

/**
 * Ce que fait le bouton d'achat pour le choix en cours, en tenant compte du panier :
 * - le premier choix (l'article de la fiche) s'ajoute toujours ;
 * - pour les autres, on n'ajoute que ce qui manque ;
 * - un lot prend la place des articles qu'il contient déjà, dans le même bois ou la même taille.
 */
export function useChoice(o: Option, first: boolean, variant: Variant) {
  const { now } = useNow()
  const { items, updateQuantity } = useCart()
  const add = useAdd()
  const { frameColor, format } = variant

  const inCart = (id: string) => items.some((i) => i.product.id === id && i.format === format)
  const missing = first ? o.add : o.add.filter((x) => !inCart(x.id))
  const lot = missing.length === 1 && missing[0].isBundle && !inCart(missing[0].id) ? missing[0] : undefined
  const from = lot ? partsOf(lot, items.filter((i) => i.frameColor === frameColor && i.format === format)).from : []
  const changes = from.length > 0 || missing.length < o.add.length

  const take = (list: string, img?: HTMLImageElement | null) => {
    from.forEach((i) => updateQuantity(lineKey(i), i.quantity - 1))
    add(missing, variant, list, img)
  }

  if (!missing.length) return { done: true as const, take }

  const verb = from.length ? 'Prendre' : 'Ajouter'
  const what = changes ? (missing.length === 2 ? 'les deux' : kind(missing[0])) : first && o.pieces === 1 ? 'au panier' : allOf(o.pieces)
  const cost = !changes ? o.total : lot ? swapCost(items, from, lot, now, format) : extraCost(items, missing, now, format)
  const price = !changes ? eur(cost) : cost < 0 ? `${eur(-cost)} de moins` : `${eur(cost)} de plus`

  return { done: false as const, take, label: `${verb} ${what} · ${price}`, was: changes || o.was <= o.total ? undefined : o.was, note: noteFor() }

  /** « Sabr est déjà dans votre panier : le trio le remplace. » */
  function noteFor() {
    if (!lot || !from.length) return undefined
    const many = from.length > 1
    const it = many ? 'les' : from[0].product.poster && !from[0].product.isBundle ? 'la' : 'le'
    const names = from.map((i) => i.product.name).join(' et ')
    return `${names} ${many ? 'sont' : 'est'} déjà dans votre panier\u00a0: ${lot.bundleSize === 4 ? 'le lot' : kind(lot)} ${it} remplace.`
  }
}
