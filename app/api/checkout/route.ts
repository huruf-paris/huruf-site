import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { rateLimit } from '@/lib/rateLimit'
import { products, FORMATS, type Format, type Product, type Wood } from '@/data/products'
import { aovDiscountActive, aovPercent } from '@/lib/aov'
import { orderDetail, orderName, stripeImageUrl, woodLabel, woodOf } from '@/lib/order'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
})

const VALID_FORMATS = Object.keys(FORMATS) as Format[]

/** Pays de livraison acceptés (les mêmes que la FAQ et les CGV). */
const COUNTRIES: Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[] = [
  'FR',
  'BE',
  'CH',
  'LU',
  'MC',
]

/**
 * Coupon Stripe réutilisable pour la remise multi-tableaux.
 * On le récupère s'il existe déjà, sinon on le crée une seule fois.
 */
async function getAovCoupon(): Promise<string> {
  const id = `AOV${aovPercent()}`
  try {
    await stripe.coupons.retrieve(id)
  } catch {
    await stripe.coupons.create({
      id,
      percent_off: aovPercent(),
      duration: 'once',
      name: `Remise multi-tableaux -${aovPercent()}%`,
    })
  }
  return id
}

/** Panier refusé : le message est montré tel quel au client (réponse 400). */
class CartError extends Error {}

/**
 * Article résolu côté serveur. Le prix N'EST JAMAIS lu depuis le client :
 * on identifie le produit par son `id` + `format` + `isLot`, puis on
 * recalcule le prix depuis le catalogue (data/products.ts). Cela empêche
 * toute manipulation du montant payé depuis le navigateur.
 */
interface ResolvedItem {
  product: Product
  format: Format
  isLot: boolean
  quantity: number
  unitPrice: number
  wood: Wood
}

function resolveItems(raw: unknown): ResolvedItem[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new CartError('Votre panier est vide.')
  }
  if (raw.length > 20) {
    throw new CartError("Trop d'articles dans le panier (20 lignes au plus).")
  }

  return raw.map((entry) => {
    if (typeof entry !== 'object' || entry === null) throw new CartError('Panier illisible. Rechargez la page.')
    const i = entry as Record<string, unknown>

    // ── Produit (identifié par id, jamais par le prix client) ──
    const product = typeof i.id === 'string' ? products.find((p) => p.id === i.id) : undefined
    if (!product) throw new CartError("Un article du panier n'existe plus. Retirez-le pour continuer.")
    if (product.outOfStock) {
      throw new CartError(`${product.name} est épuisé pour le moment. Retirez-le du panier pour continuer.`)
    }

    // ── Format ──
    if (typeof i.format !== 'string' || !VALID_FORMATS.includes(i.format as Format)) {
      throw new CartError(`${product.name} : ce format n'est plus vendu. Retirez-le du panier puis ajoutez-le de nouveau.`)
    }
    const format = i.format as Format

    // ── Ancien « lot de 3 du même tableau » (anciens paniers seulement ; un lot reste un lot) ──
    const isLot = Boolean(i.isLot) && !product.isBundle

    // ── Quantité ──
    if (typeof i.quantity !== 'number' || i.quantity < 1 || i.quantity > 10 || !Number.isInteger(i.quantity)) {
      throw new CartError('Quantité invalide : de 1 à 10 par article.')
    }

    // ── PRIX : recalculé côté serveur depuis le catalogue ──
    const unitPrice = isLot ? product.prices[format].lot3 : product.prices[format].single
    if (typeof unitPrice !== 'number' || unitPrice <= 0) {
      throw new CartError(`${product.name} n'a pas de prix pour le moment. Retirez-le du panier pour continuer.`)
    }

    return {
      product,
      format,
      isLot,
      quantity: i.quantity,
      unitPrice,
      // Bois du cadre : « Noyer » ou « Bois naturel ». Les anciens cadres (noir, doré, blanc)
      // deviennent le noyer, comme dans le panier ; le client le voit avant de payer.
      wood: woodOf(i.frameColor),
    }
  })
}

/** Résumé lisible de la commande (tableau de bord Stripe) : « Hubb · L’amour, cadre noyer ×1 ; … » */
const summaryOf = (items: ResolvedItem[]) =>
  items
    .map((i) => {
      const cadre = `${i.product.isBundle || i.isLot ? 'cadres' : 'cadre'} ${woodLabel(i.wood).toLowerCase()}`
      return `${orderName(i.product)}${i.isLot ? ', lot de 3' : ''}, ${cadre} ×${i.quantity}`
    })
    .join(' ; ')
    .slice(0, 480)

export async function POST(req: NextRequest) {
  // ── Rate limiting : 5 tentatives de paiement / minute par IP ──
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    '127.0.0.1'

  const limit = rateLimit(ip, { limit: 5, windowMs: 60_000 })
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Trop de tentatives. Veuillez patienter une minute.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(Math.ceil((limit.resetAt - Date.now()) / 1000)),
        },
      }
    )
  }

  // ── Panier : vérifié avant tout appel à Stripe ──
  let items: ResolvedItem[]
  try {
    const body = (await req.json()) as { items?: unknown }
    items = resolveItems(body?.items)
  } catch (err) {
    const message = err instanceof CartError ? err.message : 'Panier illisible. Rechargez la page.'
    return NextResponse.json({ error: message }, { status: 400 })
  }

  // ── Vérification clé Stripe ──
  if (!process.env.STRIPE_SECRET_KEY) {
    console.error('STRIPE_SECRET_KEY manquante')
    return NextResponse.json({ error: 'Configuration paiement manquante' }, { status: 500 })
  }

  try {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map((item) => ({
      price_data: {
        currency: 'eur',
        product_data: {
          // « Hubb · L’amour », puis « Cadre noyer · 30 × 40 cm » (pas de tiret long, pas d'emoji)
          name: orderName(item.product),
          description: orderDetail(item.product, item.wood, item.isLot, item.format),
          // Rendu du studio dans le bois choisi s'il existe, sinon la photo principale (JPEG, https)
          images: [stripeImageUrl(item.product, item.wood)],
          // Lu par le webhook pour les mails de commande
          metadata: {
            product_id: item.product.id,
            bois: woodLabel(item.wood),
            format: item.format,
            isLot: String(item.isLot),
          },
        },
        unit_amount: Math.round(item.unitPrice * 100),
      },
      quantity: item.quantity,
    }))

    // ── Remise automatique multi-tableaux (nb d'articles calculé serveur) ──
    const totalQty = items.reduce((sum, item) => sum + item.quantity, 0)
    const summary = summaryOf(items)

    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      locale: 'fr',
      shipping_address_collection: {
        allowed_countries: COUNTRIES,
      },
      // Téléphone demandé pour la livraison (il figure dans la notification de commande)
      phone_number_collection: { enabled: true },
      shipping_options: [
        {
          // Pas d'estimation de date : la promesse porte sur l'expédition, pas sur la réception
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: { amount: 0, currency: 'eur' },
            display_name: 'Livraison offerte, expédiée sous 3 à 5 jours ouvrés',
          },
        },
      ],
      success_url: `${siteUrl}/commande-confirmee?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/boutique`,
      metadata: {
        source: 'huruf-site',
        ip: ip.slice(0, 45), // anonymisé
        articles: summary,
      },
      // Visible dans les paiements du tableau de bord Stripe
      payment_intent_data: {
        description: `Commande Hurûf Paris : ${summary}`.slice(0, 500),
        metadata: { articles: summary },
      },
      // Expire après 3h (au lieu des 24h par défaut) : assez court pour qu'une
      // relance panier-abandonné (voir /api/webhook) reste pertinente, assez
      // long pour qu'un client distrait puisse revenir finaliser normalement.
      expires_at: Math.floor(Date.now() / 1000) + 3 * 60 * 60,
    }

    // Remise auto si éligible ; sinon champ code promo (HURUF10). Si le coupon
    // échoue, on NE casse PAS le paiement (repli sans remise).
    let discountApplied = false
    if (aovDiscountActive(totalQty)) {
      try {
        sessionParams.discounts = [{ coupon: await getAovCoupon() }]
        discountApplied = true
      } catch (couponErr) {
        console.error('Remise AOV non appliquée:', couponErr)
      }
    }
    if (!discountApplied) {
      sessionParams.allow_promotion_codes = true
    }

    const session = await stripe.checkout.sessions.create(sessionParams)

    return NextResponse.json({ url: session.url })
  } catch (err) {
    // Ne pas exposer les détails d'erreur
    console.error('Checkout error:', err)
    return NextResponse.json({ error: 'Erreur lors de la création du paiement' }, { status: 500 })
  }
}
