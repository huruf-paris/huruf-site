'use client'

import { Suspense, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { trackPurchase, type TrackedItem } from '@/lib/analytics'
import { clearSnapshot, readSnapshot } from '@/lib/checkout'
import { CONSENT_EVENT, getConsent } from '@/lib/consent'
import { useCart } from '@/context/CartContext'

const DONE_PREFIX = 'huruf_purchase_'
const running = new Set<string>()

/**
 * Compte la vente dans Google Analytics avec son vrai montant :
 * d'abord le montant lu chez Stripe (remises et code compris), sinon celui du
 * panier gardé au moment de payer. Une seule fois par commande, et seulement
 * après « Accepter » dans le bandeau cookies (y compris si la personne accepte
 * sur cette page).
 */
async function trackOnce(sessionId: string) {
  if (getConsent() !== 'granted' || running.has(sessionId)) return
  try {
    if (localStorage.getItem(DONE_PREFIX + sessionId)) return
  } catch {
    // stockage bloqué : on continue
  }
  running.add(sessionId)
  const snap = readSnapshot()
  let total = snap?.total
  let items: TrackedItem[] = snap?.items ?? []
  try {
    const res = await fetch(`/api/commande?session_id=${encodeURIComponent(sessionId)}`, { cache: 'no-store' })
    if (res.ok) {
      const data = (await res.json()) as {
        value?: number
        items?: { id?: string; name: string; wood?: string; quantity: number; price: number }[]
      }
      if (typeof data.value === 'number' && data.value > 0) total = data.value
      if (!items.length && data.items?.length) {
        items = data.items.map((i) => ({
          productId: i.id || i.name,
          productName: i.name,
          format: '30 × 40 cm',
          price: i.price,
          quantity: i.quantity,
          frameColor: i.wood || undefined,
        }))
      }
    }
  } catch {
    // pas de réponse de Stripe : on garde le montant du panier
  }
  if (typeof total === 'number' && total > 0) {
    trackPurchase({ transactionId: sessionId, total, items })
    try {
      localStorage.setItem(DONE_PREFIX + sessionId, '1')
    } catch {
      // rien à faire
    }
    clearSnapshot()
  }
  running.delete(sessionId)
}

function Content() {
  const sessionId = useSearchParams().get('session_id')
  const { clearCart, hydrated } = useCart()
  const done = useRef(false)

  useEffect(() => {
    if (!sessionId || !hydrated || done.current) return
    done.current = true
    // Le paiement est confirmé (retour de Stripe) : on vide le panier
    // pour éviter qu'un client ne repaie les mêmes articles par erreur.
    clearCart()
    trackOnce(sessionId)
  }, [sessionId, hydrated, clearCart])

  // Accord donné sur cette page : la vente est comptée à ce moment-là
  useEffect(() => {
    if (!sessionId) return
    const onConsent = () => trackOnce(sessionId)
    window.addEventListener(CONSENT_EVENT, onConsent)
    return () => window.removeEventListener(CONSENT_EVENT, onConsent)
  }, [sessionId])

  return (
    <div className="wrap center-page">
      <div className="box">
        <p className="cap">Commande confirmée</p>
        <h1>Merci pour votre commande</h1>
        <p className="sub">
          Votre paiement a bien été reçu. Vous allez recevoir un email de confirmation. Votre commande est expédiée
          sous 3 à 5 jours ouvrés, avec un numéro de suivi envoyé par email.
        </p>
        <div className="btns">
          <Link className="btn" href="/boutique">
            Retour à la boutique
          </Link>
          <Link className="btn ghost" href="/contact">
            Une question ?
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function CommandeConfirmeePage() {
  return (
    <Suspense fallback={<div className="wrap center-page" />}>
      <Content />
    </Suspense>
  )
}
