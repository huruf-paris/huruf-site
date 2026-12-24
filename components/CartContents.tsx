'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from '@/components/Img'
import Icon from './Icon'
import Price from './Price'
import { useNow } from './NowProvider'
import { useCart, lineKey, MAX_QTY, type CartItem } from '@/context/CartContext'
import { FORMATS, cartName, defaultFormat, hrefOf, photoFor, priceOf, type Product } from '@/data/products'
import { SHIP_ZONE, woodFromLabel } from '@/data/site'
import { trackAddToCart } from '@/lib/analytics'
import { AOV_MIN_ITEMS, linesNow, offerAt, percentAt } from '@/lib/aov'
import { cartTotals, startCheckout } from '@/lib/checkout'
import { dayText, leftText, parisDay, shipBy } from '@/lib/dates'
import { eur } from '@/lib/format'
import { cartOffer } from '@/lib/offers'

/** Où l'on en est de la remise, puis les lignes du panier (ou panier vide). */
export function CartLines({ onNavigate, big = false }: { onNavigate?: () => void; big?: boolean }) {
  const { items, updateQuantity, removeItem } = useCart()
  const { now } = useNow()
  const { count } = cartTotals(items, now)
  const paid = linesNow(items, now)
  const sale = Boolean(offerAt(now))

  if (!count) {
    return (
      <div className="cart-empty">
        <p>Votre panier est vide.</p>
        <Link className="btn" href="/boutique" onClick={onNavigate}>
          Voir les tableaux
        </Link>
        <Link className="lnk" href="/affiches" onClick={onNavigate}>
          Les affiches sans cadre
        </Link>
      </div>
    )
  }

  return (
    <>
      <Steps items={items} count={count} now={now} />
      {items.map((l, i) => {
        const k = lineKey(l)
        const p = l.product
        // Photo de la ligne : celle du cadre choisi quand le studio l'a
        const img = photoFor(p, woodFromLabel(l.frameColor))
        return (
          <div className="line" key={k}>
            <div className={`lim${p.poster ? ' sq' : ''}`}>
              <Image src={img} alt="" fill sizes={big ? '90px' : '72px'} />
            </div>
            <div>
              <h3>
                <Link href={hrefOf(p)} onClick={onNavigate}>
                  {cartName(p)}
                </Link>
              </h3>
              <small>{detailOf(l)}</small>
              <div className="qty">
                <button type="button" data-cq="-1" aria-label={`En retirer : ${cartName(p)}`} onClick={() => updateQuantity(k, l.quantity - 1)}>
                  <Icon name="minus" />
                </button>
                <output aria-live="polite">{l.quantity}</output>
                <button
                  type="button"
                  data-cq="1"
                  aria-label={`En ajouter : ${cartName(p)}`}
                  disabled={l.quantity >= MAX_QTY}
                  onClick={() => updateQuantity(k, l.quantity + 1)}
                >
                  <Icon name="plus" />
                </button>
              </div>
            </div>
            <div>
              <p className="lp">
                <Price {...paid[i]} hot={sale} />
              </p>
              <button className="rm" type="button" data-rm onClick={() => removeItem(k)}>
                Retirer
              </button>
            </div>
          </div>
        )
      })}
      <Suggestion onNavigate={onNavigate} />
    </>
  )
}

/** Sous le nom : le cadre, ou « sans cadre », et la taille */
function detailOf({ product: p, frameColor, format }: CartItem) {
  const frame = frameColor.toLowerCase()
  const size = FORMATS[format].replace(/ /g, '\u00a0')
  if (p.poster) return p.bundleSize ? `${p.bundleSize} affiches ${frame} · ${size}` : `${frameColor} · ${size}`
  if (p.bundleSize) return `Cadres ${frame} · ${p.bundleSize} × ${size}`
  return `Cadre ${frame} · ${size}`
}

/**
 * La remise en deux marches : au premier tableau pendant une offre, puis dès 2 articles.
 * Toute l'année, et pour les affiches, il n'y a que la deuxième.
 */
function Steps({ items, count, now }: { items: CartItem[]; count: number; now: number }) {
  const posters = items.every((i) => i.product.poster)
  const offer = posters ? null : offerAt(now)
  const top = percentAt(now, AOV_MIN_ITEMS, posters)
  const missing = Math.max(0, AOV_MIN_ITEMS - count)

  // Pendant une offre, des tableaux et des affiches ensemble : chacun a son taux
  if (offer && items.some((i) => i.product.poster))
    return (
      <div className="nudge">
        <p>
          <b>−{top}&nbsp;%</b> sur vos tableaux, jusqu’au {dayText(offer.lastDay)}, et <b>−{percentAt(now, count, true)}&nbsp;%</b> sur vos affiches.
        </p>
      </div>
    )

  return (
    <div className="nudge">
      {missing ? (
        <p>
          Encore {missing} article : <b>−{top}&nbsp;%</b> sur tout le panier.
        </p>
      ) : (
        <p>
          <b>−{top}&nbsp;%</b> sur tout votre panier{offer && `, jusqu’au ${dayText(offer.lastDay)}`}.
        </p>
      )}
      <ol className="steps">
        {[1, AOV_MIN_ITEMS].map((n) => (
          <li key={n} className={count >= n ? 'ok' : undefined}>
            {n === 1 ? '1 article' : `${n} articles`}
            {percentAt(now, n, posters) ? <b>−{percentAt(now, n, posters)}&nbsp;%</b> : <span>prix habituel</span>}
          </li>
        ))}
      </ol>
    </div>
  )
}

const NB = ['', 'un', 'deux', 'trois']
const sizeName = (p: Product) => (p.bundleSize === 2 ? 'duo' : p.bundleSize === 3 ? 'trio' : `lot de ${p.bundleSize}`)

/** « Votre affiche existe en duo », « Vos deux tableaux existent en trio », « Votre duo existe en trio » */
function lotTitle(lot: Product, from: CartItem[]) {
  if (from.length > 1) return `Vos ${NB[from.length]} ${lot.poster ? 'affiches' : 'tableaux'} existent en ${sizeName(lot)}`
  return `Votre ${from[0].product.isBundle ? sizeName(from[0].product) : 'affiche'} existe en ${sizeName(lot)}`
}

/** « 18,00 € de plus, pour une affiche de plus » */
function lotGain(lot: Product, more: number, delta: number) {
  const what = lot.poster ? 'affiches' : 'tableaux'
  if (!more) return `${eur(-delta)} de moins, pour les mêmes ${what}`
  return `${eur(delta)} de plus, pour ${more > 1 ? `${NB[more]} ${what}` : lot.poster ? 'une affiche' : 'un tableau'} de plus`
}

/** Une seule proposition sous les lignes du panier (voir lib/offers.ts). */
function Suggestion({ onNavigate }: { onNavigate?: () => void }) {
  const { items, addItem, updateQuantity } = useCart()
  const { now } = useNow()
  const offer = cartOffer(items, now)
  if (!offer) return null
  const p = offer.kind === 'lot' ? offer.lot : offer.product
  const format = offer.kind === 'lot' ? offer.format : defaultFormat(p)

  const take = () => {
    // Passer au lot : les articles qu'il contient quittent le panier, le lot les remplace
    if (offer.kind === 'lot') offer.from.forEach((i) => updateQuantity(lineKey(i), i.quantity - 1))
    const price = priceOf(p, now, format)
    addItem({ product: p, format, quantity: 1, unitPrice: price, frameColor: offer.frameColor })
    trackAddToCart({
      productId: p.id,
      productName: p.nameFr,
      format: FORMATS[format],
      price,
      quantity: 1,
      frameColor: offer.frameColor,
      list: 'Panier',
    })
  }

  return (
    <div className={`sugg${offer.kind === 'lot' ? ' swap' : ''}`}>
      <p className="sugg-t">
        {offer.kind === 'lot' ? lotTitle(p, offer.from) : `Il va bien avec ${offer.beside.isBundle ? 'votre lot' : offer.beside.name}`}
      </p>
      <div className="sugg-r">
        <Link className={`lim${p.poster ? ' sq' : ''}`} href={hrefOf(p)} onClick={onNavigate} tabIndex={-1} aria-hidden="true">
          <Image src={photoFor(p, woodFromLabel(offer.frameColor))} alt="" fill sizes="64px" />
        </Link>
        <div>
          <b>
            <Link href={hrefOf(p)} onClick={onNavigate}>
              {p.name}
            </Link>
          </b>
          {offer.kind === 'add' ? (
            <>
              <Price now={offer.delta} was={offerAt(now) ? priceOf(p, now) : offer.delta} />
              <small>de plus, remise comprise</small>
            </>
          ) : (
            <small>{lotGain(p, offer.more, offer.delta)}</small>
          )}
        </div>
        <button className="btn ghost" type="button" data-sugg={p.slug} onClick={take}>
          {offer.kind === 'lot' ? `Prendre le ${sizeName(p)}` : 'Ajouter'}
        </button>
      </div>
    </div>
  )
}

/** Totaux, bouton « Commander » vers le paiement Stripe. */
export function CartSummary({ onNavigate }: { onNavigate?: () => void }) {
  const { items } = useCart()
  const { now } = useNow()
  const { percent, discount, total, was } = cartTotals(items, now)
  const offer = offerAt(now)
  // Le compte à rebours ne vaut que pour un prix vraiment réduit par l'offre
  const cut = offer && was > total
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
      {percent > 0 && (
        <div className="trow disc-row">
          <span>Vous gagnez</span>
          <span>{eur(discount)}</span>
        </div>
      )}
      <div className="trow tot">
        <span>Total, livraison offerte</span>
        <Price now={total} was={was} hot={Boolean(offer)} />
      </div>
      <button className="btn block" type="button" data-checkout onClick={checkout} disabled={loading}>
        <Icon name="lock" />
        {loading ? 'Ouverture du paiement…' : `Commander · ${eur(total)}`}
      </button>
      {error && (
        <p className="co-err" role="alert">
          {error}
        </p>
      )}
      {cut && (
        <p className="small center hot">
          Encore <b>{leftText(offer.end, now)}</b> à ce prix
        </p>
      )}
      <p className="small center">Envoyé au plus tard le {dayText(shipBy(parisDay(now), items.some((i) => i.product.poster)))} · Retour sous 14 jours</p>
      <p className="small center">
        Nous livrons {SHIP_ZONE}.{' '}
        <Link href="/faq#livraison" onClick={onNavigate}>
          Voir les pays
        </Link>
      </p>
    </>
  )
}
