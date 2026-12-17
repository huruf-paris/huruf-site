/**
 * Panier → paiement Stripe.
 *
 * Le montant payé est toujours recalculé par le serveur (app/api/checkout) :
 * ici, on n'envoie que de quoi reconnaître chaque article. Les totaux
 * ci-dessous servent à l'affichage et suivent exactement la règle du serveur :
 * −10 % dès 2 articles (un lot compte pour un article), sans code.
 */
import type { CartItem } from '@/context/CartContext'
import { FORMATS } from '@/data/products'
import { AOV_DISCOUNT, aovDiscountActive } from './aov'
import { trackBeginCheckout, type TrackedItem } from './analytics'

export function cartTotals(items: CartItem[]) {
  const count = items.reduce((n, i) => n + i.quantity, 0)
  const subtotal = Math.round(items.reduce((t, i) => t + i.unitPrice * i.quantity, 0) * 100) / 100
  const active = aovDiscountActive(count)
  const discount = active ? Math.round(subtotal * 100 * AOV_DISCOUNT) / 100 : 0
  return { count, subtotal, active, discount, total: Math.round((subtotal - discount) * 100) / 100 }
}

export const toTracked = (items: CartItem[]): TrackedItem[] =>
  items.map((i) => ({
    productId: i.product.id,
    productName: i.product.nameFr,
    format: FORMATS[i.format],
    price: i.unitPrice,
    quantity: i.quantity,
    isLot: i.isLot,
    frameColor: i.frameColor,
  }))

/* ── Ce que contenait le panier au moment de payer ──
 * Gardé dans le navigateur le temps du paiement, pour compter la vente avec
 * son vrai montant sur la page « commande confirmée » (Google Analytics). */
const SNAPSHOT_KEY = 'huruf_checkout'
const SNAPSHOT_MAX_AGE_MS = 6 * 60 * 60 * 1000

export interface CheckoutSnapshot {
  t: number
  total: number
  items: TrackedItem[]
}

export function saveSnapshot(items: CartItem[]) {
  try {
    const snap: CheckoutSnapshot = { t: Date.now(), total: cartTotals(items).total, items: toTracked(items) }
    localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(snap))
  } catch {
    // stockage bloqué : la vente sera comptée avec le montant lu chez Stripe
  }
}

export function readSnapshot(): CheckoutSnapshot | null {
  try {
    const raw = localStorage.getItem(SNAPSHOT_KEY)
    if (!raw) return null
    const s = JSON.parse(raw) as CheckoutSnapshot
    if (typeof s.t !== 'number' || Date.now() - s.t > SNAPSHOT_MAX_AGE_MS) return null
    if (typeof s.total !== 'number' || !Array.isArray(s.items)) return null
    return s
  } catch {
    return null
  }
}

export function clearSnapshot() {
  try {
    localStorage.removeItem(SNAPSHOT_KEY)
  } catch {
    // rien à faire
  }
}

/**
 * Ouvre la page de paiement Stripe. Renvoie un message d'erreur lisible si le
 * paiement n'a pas pu s'ouvrir (sinon la page part vers Stripe).
 */
export async function startCheckout(items: CartItem[]): Promise<string | null> {
  trackBeginCheckout({ items: toTracked(items), total: cartTotals(items).total })
  try {
    // On n'envoie QUE de quoi identifier l'article : le prix est
    // recalculé côté serveur depuis le catalogue (sécurité).
    const payload = items.map((item) => ({
      id: item.product.id,
      format: item.format,
      isLot: item.isLot,
      quantity: item.quantity,
      frameColor: item.frameColor,
    }))
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: payload }),
    })
    const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string }
    if (data.url) {
      saveSnapshot(items)
      window.location.href = data.url
      return null
    }
    // Les erreurs de validation du serveur sont lisibles (ex. « rupture de stock »)
    if (res.status === 400 && data.error) return data.error
    return 'Le paiement n’a pas pu s’ouvrir. Réessayez dans un instant.'
  } catch {
    return 'Le paiement n’a pas pu s’ouvrir. Vérifiez votre connexion et réessayez.'
  }
}
