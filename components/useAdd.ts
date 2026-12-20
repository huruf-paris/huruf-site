'use client'

import { useCallback } from 'react'
import { useUI } from './UIProvider'
import { useCart } from '@/context/CartContext'
import { DEFAULT_FORMAT, FORMATS, cartName, priceOf, type Format, type Product, type Wood } from '@/data/products'
import { WOODS } from '@/data/site'
import { trackAddToCart } from '@/lib/analytics'

/** Ce que l'on choisit en plus de l'article : le bois d'un tableau, ou la taille d'une affiche (sans cadre) */
export interface Variant {
  frameColor: string
  format: Format
}

export const inWood = (wood: Wood): Variant => ({ frameColor: WOODS[wood].label, format: DEFAULT_FORMAT })

/** « Sabr ajouté · cadre noyer », « 3 affiches ajoutées · 30 × 42 cm » */
function added(products: Product[], { frameColor, format }: Variant): string {
  if (products[0].poster) {
    const n = products.reduce((t, p) => t + (p.bundleSize ?? 1), 0)
    return `${n > 1 ? `${n} affiches ajoutées` : `${cartName(products[0])} ajoutée`} · ${FORMATS[format]}`
  }
  const names = products.map((p) => p.name).join(' et ')
  const frame = frameColor.toLowerCase()
  return products.length > 1 ? `${names.length > 24 ? 'Les deux' : names} ajoutés · cadres ${frame}` : `${names} ajouté · cadre ${frame}`
}

/**
 * Ajoute un ou plusieurs articles d'un seul appui (fiches, duos, idées cadeaux).
 * `list` dit d'où vient l'ajout dans Google Analytics.
 */
export function useAdd() {
  const { addItem } = useCart()
  const { fly, toast } = useUI()
  return useCallback(
    (products: Product[], variant: Variant, list: string, img?: HTMLImageElement | null) => {
      const { frameColor, format } = variant
      products.forEach((p) => {
        const price = priceOf(p, Date.now(), format)
        addItem({ product: p, format, quantity: 1, unitPrice: price, frameColor })
        trackAddToCart({ productId: p.id, productName: p.nameFr, format: FORMATS[format], price, quantity: 1, frameColor, list })
      })
      fly(img)
      toast(added(products, variant))
    },
    [addItem, fly, toast]
  )
}
