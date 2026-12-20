/**
 * Hurûf Paris : Google Analytics 4 (visites et événements de vente).
 * Référence : https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
 *
 * Rien n'est envoyé sans l'accord donné dans le bandeau cookies
 * (voir lib/consent.ts et components/Analytics.tsx).
 */
import { getConsent } from './consent'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
    __hurufGa?: boolean
  }
}

export const GA_ID = 'G-DEXY3DE20Q'

/**
 * Stripe renvoie vers « commande confirmée » avec le numéro du paiement dans l'adresse. La page l'enlève tout de
 * suite, puis prévient ici (app/commande-confirmee/page.tsx) : tant qu'il y est, rien n'est mesuré.
 */
export const CLEAN_EVENT = 'huruf:adresse'
export const canMeasure = () => getConsent() === 'granted' && !window.location.search.includes('session_id=')

/**
 * Prépare gtag (file d'attente) une seule fois, après accord.
 * Le script de Google, chargé ensuite, lit cette file dans l'ordre.
 */
export function initGtag() {
  if (typeof window === 'undefined' || window.__hurufGa) return
  if (!canMeasure()) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // gtag attend l'objet `arguments` lui-même, pas un tableau
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
  window.__hurufGa = true
}

function sendEvent(eventName: string, params: Record<string, unknown>) {
  if (typeof window === 'undefined' || !canMeasure()) return
  initGtag()
  window.gtag?.('event', eventName, params)
}

/** Formate un prix en nombre décimal (ex : 47.99) */
const fmt = (price: number) => Math.round(price * 100) / 100

export interface TrackedItem {
  productId: string
  productName: string
  format: string
  price: number
  quantity: number
  frameColor?: string
  /** D'où vient l'ajout : « Duo fiche », « Panier », « Idées cadeaux »… (pour savoir ce qui fait vendre) */
  list?: string
}

const variantOf = (i: TrackedItem) => `${i.format}${i.frameColor ? ` · ${i.frameColor}` : ''}`

const toGaItem = (i: TrackedItem) => ({
  item_id: i.productId,
  item_name: i.productName,
  item_category: 'Calligraphie arabe',
  item_variant: variantOf(i),
  price: fmt(i.price),
  quantity: i.quantity,
  ...(i.list ? { item_list_name: i.list } : {}),
})

/** view_item : un client voit une fiche produit */
export function trackViewItem(params: { productId: string; productName: string; format: string; price: number }) {
  sendEvent('view_item', {
    currency: 'EUR',
    value: fmt(params.price),
    items: [toGaItem({ ...params, quantity: 1 })],
  })
}

/** add_to_cart : un client ajoute au panier */
export function trackAddToCart(item: TrackedItem) {
  sendEvent('add_to_cart', {
    currency: 'EUR',
    value: fmt(item.price * item.quantity),
    items: [toGaItem(item)],
  })
}

/** begin_checkout : le client clique « Commander » (total remise comprise) */
export function trackBeginCheckout(params: { items: TrackedItem[]; total: number }) {
  sendEvent('begin_checkout', {
    currency: 'EUR',
    value: fmt(params.total),
    items: params.items.map(toGaItem),
  })
}

/** purchase : la commande est payée (montant réel, remise comprise) */
export function trackPurchase(params: { transactionId: string; items: TrackedItem[]; total: number }) {
  sendEvent('purchase', {
    transaction_id: params.transactionId,
    currency: 'EUR',
    value: fmt(params.total),
    shipping: 0,
    items: params.items.map(toGaItem),
  })
}
