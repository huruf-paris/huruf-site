import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { rateLimit } from '@/lib/rateLimit'

/**
 * Montant réel d'une commande payée, lu chez Stripe, pour la compter avec sa
 * vraie valeur dans Google Analytics (page « commande confirmée »).
 * Lecture seule. Ne renvoie ni nom, ni adresse, ni email : seulement le
 * montant et les lignes de la commande.
 */
export const dynamic = 'force-dynamic'

const SESSION_ID = /^cs_(test|live)_[A-Za-z0-9]{10,250}$/

export async function GET(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? req.headers.get('x-real-ip') ?? '127.0.0.1'
  if (!rateLimit(`commande:${ip}`, { limit: 20, windowMs: 60_000 }).allowed) {
    return NextResponse.json({ error: 'Trop de demandes' }, { status: 429 })
  }

  const id = req.nextUrl.searchParams.get('session_id') ?? ''
  if (!SESSION_ID.test(id)) return NextResponse.json({ error: 'Commande inconnue' }, { status: 400 })
  if (!process.env.STRIPE_SECRET_KEY) return NextResponse.json({ error: 'Indisponible' }, { status: 503 })

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' })
    const session = await stripe.checkout.sessions.retrieve(id)
    if (session.payment_status !== 'paid' || typeof session.amount_total !== 'number') {
      return NextResponse.json({ error: 'Commande non payée' }, { status: 404 })
    }
    const lineItems = await stripe.checkout.sessions.listLineItems(id, { limit: 100, expand: ['data.price.product'] })
    const items = lineItems.data.map((li) => {
      const prod = li.price?.product
      const meta = prod && typeof prod === 'object' && 'metadata' in prod ? prod.metadata : {}
      return {
        id: meta.product_id || li.description || '',
        name: li.description ?? '',
        wood: meta.bois || '',
        format: meta.format || '',
        quantity: li.quantity ?? 1,
        price: Math.round(li.amount_total / (li.quantity || 1)) / 100,
      }
    })
    return NextResponse.json({ value: session.amount_total / 100, currency: session.currency, items })
  } catch {
    return NextResponse.json({ error: 'Commande inconnue' }, { status: 404 })
  }
}
