import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { Resend } from 'resend'
import { findProduct } from '@/data/catalog'
import { printPaths } from '@/data/impression'
import { formatFor, products, type Product } from '@/data/products'
import { orderName, orderRef } from '@/lib/order'
import {
  abandonedCartEmail,
  countryName,
  customerConfirmationEmail,
  internalOrderEmail,
  reviewRequestEmail,
  type Order,
  type OrderLine,
} from '@/lib/emails'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
})

const resend = new Resend(process.env.RESEND_API_KEY || 'placeholder')

const FROM = 'Hurûf Paris <contact@huruf-paris.fr>'
const SHOP = 'contact@huruf-paris.fr'

// Lien « Demander des avis » de la fiche Google de la boutique
const GOOGLE_REVIEWS_URL = 'https://g.page/r/CQlXNwRFGLZKEBM/review'

// Désactiver le body parsing automatique de Next.js (Stripe a besoin du raw body)
export const runtime = 'nodejs'

/**
 * Commande créée avant la refonte (nom « Hubb — Amour — 30 × 40 cm · Cadre Bois naturel ») :
 * on retrouve le tableau par le début de son ancien nom, le plus long qui correspond.
 */
function productFromOldName(description: string): Product | undefined {
  return products
    .filter((p) => description.startsWith(p.nameFr))
    .sort((a, b) => b.nameFr.length - a.nameFr.length)[0]
}

/** Articles de la session, avec le bois de chaque cadre (métadonnées posées par /api/checkout). */
async function loadLines(sessionId: string): Promise<OrderLine[] | null> {
  try {
    const list = await stripe.checkout.sessions.listLineItems(sessionId, {
      limit: 100,
      expand: ['data.price.product'],
    })
    return list.data.map((li) => {
      const prod = li.price?.product
      const product = prod && typeof prod === 'object' && !('deleted' in prod && prod.deleted) ? (prod as Stripe.Product) : null
      const meta = product?.metadata ?? {}
      const description = li.description || product?.name || 'Article'
      const quantity = li.quantity ?? 1
      const catalog = findProduct(meta.product_id) ?? productFromOldName(description)
      // Ancienne commande : le bois était à la fin du nom (« · Cadre Bois naturel »)
      const oldWood = /·\s*Cadre\s+(.+)$/i.exec(description)?.[1]?.trim()
      const oldLot = !meta.bois && /Lot de 3/i.test(description)
      return {
        name: catalog ? `${orderName(catalog)}${oldLot ? ', lot de 3' : ''}` : description,
        wood: meta.bois || oldWood || 'non précisé',
        detail: product?.description || (oldWood ? `Cadre ${oldWood.toLowerCase()}` : ''),
        // Affiche : les fichiers à imprimer, à la taille commandée
        print: catalog?.poster ? printPaths(catalog, formatFor(catalog, meta.format)) : undefined,
        quantity,
        unitCents: li.price?.unit_amount ?? Math.round(li.amount_subtotal / quantity),
        totalCents: li.amount_subtotal,
      }
    })
  } catch (err) {
    console.error('Articles de la commande illisibles:', err)
    return null
  }
}

/** Tout ce qu'il faut savoir d'une commande payée. Ne lève jamais d'erreur. */
async function loadOrder(event: Stripe.Event, session: Stripe.Checkout.Session): Promise<Order> {
  // La session relue avec notre version d'API (adresse, téléphone, nom de la remise)
  let full: Stripe.Checkout.Session = session
  try {
    full = await stripe.checkout.sessions.retrieve(session.id, { expand: ['total_details.breakdown'] })
  } catch (err) {
    console.error('Session Stripe illisible, données de l’événement utilisées:', err)
  }

  // Adresse de livraison : les versions récentes de l'API Stripe la placent dans
  // collected_information, les anciennes dans shipping_details.
  const { collected_information } = full as Stripe.Checkout.Session & {
    collected_information?: { shipping_details?: Stripe.Checkout.Session['shipping_details'] } | null
  }
  const shipping = collected_information?.shipping_details ?? full.shipping_details
  const a = shipping?.address
  const address = shipping
    ? [
        shipping.name,
        a?.line1,
        a?.line2,
        [a?.postal_code, a?.city].filter(Boolean).join(' '),
        a?.state,
        countryName(a?.country),
      ].filter((x): x is string => Boolean(x && x.trim()))
    : []

  const discount = full.total_details?.breakdown?.discounts?.[0]?.discount
  const discountLabel = discount?.coupon?.name || discount?.coupon?.id || null
  const pi = full.payment_intent

  return {
    ref: orderRef(session.id),
    sessionId: session.id,
    paymentId: typeof pi === 'string' ? pi : pi?.id ?? null,
    date: new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', dateStyle: 'short', timeStyle: 'short' }).format(
      new Date((event.created || Date.now() / 1000) * 1000)
    ),
    customer: {
      name: full.customer_details?.name || shipping?.name || null,
      email: full.customer_details?.email || null,
      phone: full.customer_details?.phone || null,
    },
    address,
    lines: await loadLines(session.id),
    subtotalCents: full.amount_subtotal ?? null,
    discountCents: full.total_details?.amount_discount ?? 0,
    discountLabel,
    totalCents: full.amount_total ?? null,
  }
}

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Signature manquante' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    console.error('Webhook signature invalide:', err)
    return NextResponse.json({ error: 'Signature invalide' }, { status: 400 })
  }

  // Si Stripe renvoie le même événement, Resend ne renvoie pas le même mail (clé d'unicité, 24 h).
  const once = (kind: string, id: string) => ({ idempotencyKey: `${kind}/${id}` })

  if (event.type === 'checkout.session.completed') {
    // ── Paiement réussi ──
    const session = event.data.object as Stripe.Checkout.Session
    const order = await loadOrder(event, session)

    // Mail au client
    if (order.customer.email) {
      const m = customerConfirmationEmail(order)
      const { error } = await resend.emails.send(
        { from: FROM, to: [order.customer.email], subject: m.subject, html: m.html, text: m.text },
        once('commande-client', session.id)
      )
      if (error) console.error('Mail de confirmation au client non envoyé:', error)
    }

    // Notification interne : produits, bois, quantités, prix, remise, total, client
    {
      const m = internalOrderEmail(order)
      const { error } = await resend.emails.send(
        {
          from: FROM,
          to: [SHOP],
          ...(order.customer.email ? { replyTo: order.customer.email } : {}),
          subject: m.subject,
          html: m.html,
          text: m.text,
        },
        once('commande-interne', session.id)
      )
      if (error) console.error('Notification de commande non envoyée:', error)
    }

    // Demande d'avis, programmée quand le colis est arrivé : 10 jours après la commande, 20 avec une affiche, qui
    // est imprimée à la commande. L'heure part de l'événement Stripe : la même si Stripe le renvoie.
    if (order.customer.email) {
      const m = reviewRequestEmail(order.customer.name, GOOGLE_REVIEWS_URL, order.lines)
      const days = order.lines?.some((l) => l.print) ? 20 : 10
      const scheduledAt = new Date((event.created + days * 24 * 60 * 60) * 1000).toISOString()
      const { error } = await resend.emails.send(
        { from: FROM, to: [order.customer.email], subject: m.subject, html: m.html, text: m.text, scheduledAt },
        once('avis', session.id)
      )
      if (error) console.error('Demande d’avis non programmée:', error)
    }
  } else if (event.type === 'checkout.session.expired') {
    // ── Panier abandonné : le client a commencé le paiement (Stripe connaît
    // son email) mais n'a pas terminé avant l'expiration de la session (3h,
    // voir /api/checkout). On lui envoie une relance unique et douce.
    const session = event.data.object as Stripe.Checkout.Session
    const customerEmail = session.customer_details?.email

    if (customerEmail) {
      const m = abandonedCartEmail(session.customer_details?.name || null, await loadLines(session.id))
      const { error } = await resend.emails.send(
        { from: FROM, to: [customerEmail], subject: m.subject, html: m.html, text: m.text },
        once('relance', session.id)
      )
      if (error) console.error('Relance panier abandonné non envoyée:', error)
    }
  }

  return NextResponse.json({ received: true })
}
