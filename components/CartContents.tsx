'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Icon from './Icon'
import { useCart, lineKey, MAX_QTY } from '@/context/CartContext'
import { FORMATS, showsWood } from '@/data/products'
import { woodFromLabel } from '@/data/site'
import { AOV_MIN_ITEMS, aovPercent } from '@/lib/aov'
import { cartTotals, startCheckout } from '@/lib/checkout'
import { eur } from '@/lib/format'

/** Jauge de la remise + lignes du panier (ou panier vide). */
export function CartLines({ onNavigate, big = false }: { onNavigate?: () => void; big?: boolean }) {
  const { items, updateQuantity, removeItem } = useCart()
  const { count, active } = cartTotals(items)

  if (!count) {
    return (
      <div className="cart-empty">
        <p>Votre panier est vide.</p>
        <Link className="btn" href="/boutique" onClick={onNavigate}>
          Voir les tableaux
        </Link>
      </div>
    )
  }

  const missing = Math.max(0, AOV_MIN_ITEMS - count)
  return (
    <>
      <div className="nudge">
        {active ? (
          <>
            <b>−{aovPercent()} % appliqué</b> sur votre panier.
          </>
        ) : (
          <>
            Encore <b>{missing} article{missing > 1 ? 's' : ''}</b> et vous avez <b>−{aovPercent()} %</b> sur tout le panier.
          </>
        )}
        <div className="meter">
          <i style={{ width: `${Math.min(100, (count / AOV_MIN_ITEMS) * 100)}%` }} />
        </div>
      </div>
      {items.map((l) => {
        const k = lineKey(l)
        const p = l.product
        // Photo de la ligne : celle du cadre choisi quand le studio l'a
        const w = woodFromLabel(l.frameColor)
        const img = w === 'naturel' && showsWood(p, 'naturel') && p.gallery?.naturel?.[0] ? p.gallery.naturel[0] : p.cover
        return (
          <div className="line" key={k}>
            <div className="lim">
              <Image src={img} alt="" fill sizes={big ? '90px' : '72px'} />
            </div>
            <div>
              <h3>
                <Link href={`/boutique/${p.slug}`} onClick={onNavigate}>
                  {p.name}
                </Link>
              </h3>
              <small>
                {p.isBundle && p.bundleSize
                  ? `Cadres ${l.frameColor.toLowerCase()} · ${p.bundleSize} × ${FORMATS[l.format]}`
                  : `${l.isLot ? 'Lot de 3 · ' : ''}Cadre ${l.frameColor.toLowerCase()} · ${FORMATS[l.format]}`}
              </small>
              <div className="qty">
                <button type="button" data-cq="-1" aria-label={`Retirer un ${p.name}`} onClick={() => updateQuantity(k, l.quantity - 1)}>
                  <Icon name="minus" />
                </button>
                <output aria-live="polite">{l.quantity}</output>
                <button
                  type="button"
                  data-cq="1"
                  aria-label={`Ajouter un ${p.name}`}
                  disabled={l.quantity >= MAX_QTY}
                  onClick={() => updateQuantity(k, l.quantity + 1)}
                >
                  <Icon name="plus" />
                </button>
              </div>
            </div>
            <div>
              <p className="lp">{eur(l.unitPrice * l.quantity)}</p>
              <button className="rm" type="button" data-rm onClick={() => removeItem(k)}>
                Retirer
              </button>
            </div>
          </div>
        )
      })}
    </>
  )
}

/** Totaux, bouton « Commander » vers le paiement Stripe. */
export function CartSummary() {
  const { items } = useCart()
  const { subtotal, active, discount, total } = cartTotals(items)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const checkout = async () => {
    setLoading(true)
    setError('')
    const err = await startCheckout(items)
    if (err) {
      setError(err)
      setLoading(false)
    }
  }

  return (
    <>
      <div className="trow">
        <span>Sous-total</span>
        <span>{eur(subtotal)}</span>
      </div>
      {active && (
        <div className="trow disc-row">
          <span>Remise −{aovPercent()} %</span>
          <span>−{eur(discount)}</span>
        </div>
      )}
      <div className="trow">
        <span>Livraison</span>
        <span>Offerte</span>
      </div>
      <div className="trow tot">
        <span>Total</span>
        <span>{eur(total)}</span>
      </div>
      <button className="btn block" type="button" data-checkout onClick={checkout} disabled={loading}>
        <Icon name="lock" />
        {loading ? 'Ouverture du paiement…' : 'Commander'}
      </button>
      {error && (
        <p className="co-err" role="alert">
          {error}
        </p>
      )}
      <p className="small center">Expédié sous 3 à 5 jours ouvrés · Retour sous 14 jours</p>
    </>
  )
}
