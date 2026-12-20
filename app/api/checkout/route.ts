import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { rateLimit } from '@/lib/rateLimit'
import { findProduct } from '@/data/catalog'
import { SHIP_COUNTRIES } from '@/data/site'
import { FORMATS, formatsOf, priceOf, type Format, type Product, type Wood } from '@/data/products'
import { couponAt, type Coupon } from '@/lib/aov'
import { shipDays } from '@/lib/dates'
import { frameLabel, orderDetail, orderName, stripeImageUrl, woodOf } from '@/lib/order'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
})

/** Pays de livraison acceptés : ceux que le site affiche (data/site.ts), les mêmes que la FAQ et les CGV. */
const COUNTRIES = Object.keys(SHIP_COUNTRIES) as (keyof typeof SHIP_COUNTRIES)[]

/**
 * Coupon Stripe de la remise automatique (voir lib/aov.ts). Un seul taux : un coupon réutilisable, un par
 * taux et par offre ; on le récupère s'il existe déjà, sinon on le crée une seule fois. Deux taux
 * (tableaux en offre et affiches dans le même panier) : un montant, valable une fois, pour cette commande.
 */
async function ensureCoupon(c: Coupon): Promise<string> {
  if ('amountCents' in c) {
    const once = await stripe.coupons.create({
      amount_off: c.amountCents,
      currency: 'eur',
      duration: 'once',
      max_redemptions: 1,
      redeem_by: Math.floor(Date.now() / 1000) + 24 * 60 * 60,
      name: c.name,
    })
    return once.id
  }
  const { id, percent, name } = c
  try {
    await stripe.coupons.retrieve(id)
  } catch {
    await stripe.coupons.create({ id, percent_off: percent, duration: 'once', name })
  }
  return id
}

/** Panier refusé : le message est montré tel quel au client (réponse 400). */
class CartError extends Error {}

/**
 * Article résolu côté serveur. Le prix N'EST JAMAIS lu depuis le client :
 * on identifie le produit par son `id` et son `format`, puis on
 * recalcule le prix depuis le catalogue (data/catalog.ts). Cela empêche
 * toute manipulation du montant payé depuis le navigateur.
 */
interface ResolvedItem {
  product: Product
  format: Format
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
    const product = findProduct(i.id)
    if (!product) throw new CartError("Un article du panier n'existe plus. Retirez-le pour continuer.")
    if (product.outOfStock) {
      throw new CartError(`${product.name} est épuisé pour le moment. Retirez-le du panier pour continuer.`)
    }

    // ── Format ──
    const format = formatsOf(product).find((f) => f === i.format)
    if (!format) {
      throw new CartError(`${product.name} : ce format n'est plus vendu. Retirez-le du panier puis ajoutez-le de nouveau.`)
    }

    // ── Ancien « lot de 3 du même tableau » : plus vendu. En rechargeant, le panier se met à jour tout seul ──
    if (i.isLot) throw new CartError('Votre panier a changé depuis votre dernière visite. Rechargez la page pour continuer.')

    // ── Quantité ──
    if (typeof i.quantity !== 'number' || i.quantity < 1 || i.quantity > 10 || !Number.isInteger(i.quantity)) {
      throw new CartError('Quantité invalide : de 1 à 10 par article.')
    }

    // ── PRIX : recalculé côté serveur depuis le catalogue ──
    const unitPrice = priceOf(product, Date.now(), format)
    if (typeof unitPrice !== 'number' || unitPrice <= 0) {
      throw new CartError(`${product.name} n'a pas de prix pour le moment. Retirez-le du panier pour continuer.`)
    }

    return {
      product,
      format,
      quantity: i.quantity,
      unitPrice,
      // Bois du cadre : « Noyer » ou « Bois naturel ». Les anciens cadres (noir, doré, blanc)
      // deviennent le noyer, comme dans le panier ; le client le voit avant de payer.
      // Une affiche n'a pas de cadre : ce choix ne compte pas (frameLabel, orderDetail).
      wood: woodOf(i.frameColor),
    }
  })
}

/** Résumé lisible de la commande (tableau de bord Stripe) : « Hubb · L’amour, cadre noyer ×1 ; … » */
const summaryOf = (items: ResolvedItem[]) =>
  items
    .map((i) => {
      const frame = frameLabel(i.product, i.wood).toLowerCase()
      const cadre = i.product.poster ? `${frame}, ${FORMATS[i.format]}` : `${i.product.isBundle ? 'cadres' : 'cadre'} ${frame}`
      return `${orderName(i.product)}, ${cadre} ×${i.quantity}`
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
          description: orderDetail(item.product, item.wood, item.format),
          // La photo principale (JPEG, https)
          images: [stripeImageUrl(item.product, item.wood)],
          // Lu par le webhook pour les mails de commande
          metadata: {
            product_id: item.product.id,
            bois: frameLabel(item.product, item.wood),
            format: item.format,
          },
        },
        unit_amount: Math.round(item.unitPrice * 100),
      },
      quantity: item.quantity,
    }))

    // ── Remise automatique (nombre d'articles compté ici, jamais lu du client) ──
    const summary = summaryOf(items)

    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      locale: 'fr',
      shipping_address_collection: {
        allowed_countries: COUNTRIES,
      },
      // Téléphone demandé pour la livraison (il figure dans la notification de commande).
      // Dire pourquoi : sans explication, une partie des clients abandonne (Baymard, 2025).
      phone_number_collection: { enabled: true },
      custom_text: {
        shipping_address: { message: 'Votre numéro de téléphone sert seulement à la livraison, jamais à de la publicité.' },
      },
      shipping_options: [
        {
          // Pas d'estimation de date : la promesse porte sur l'expédition, pas sur la réception
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: { amount: 0, currency: 'eur' },
            display_name: `Livraison offerte, expédiée sous ${shipDays(items.some((i) => i.product.poster))}`,
          },
        },
      ],
      success_url: `${siteUrl}/commande-confirmee?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/${items.every((i) => i.product.poster) ? 'affiches' : 'boutique'}`,
      metadata: {
        source: 'huruf-site',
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
    const coupon = couponAt(Date.now(), items)
    if (coupon) {
      try {
        sessionParams.discounts = [{ coupon: await ensureCoupon(coupon) }]
        discountApplied = true
      } catch (couponErr) {
        console.error('Remise automatique non appliquée:', couponErr)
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
