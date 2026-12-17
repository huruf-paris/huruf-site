'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Icon from './Icon'
import { useUI } from './UIProvider'
import { useCart } from '@/context/CartContext'
import { DEFAULT_FORMAT, FORMATS, galleryOf, priceOf, type Product } from '@/data/products'
import { WOODS } from '@/data/site'
import { trackAddToCart } from '@/lib/analytics'
import { shownCardImage } from '@/lib/cardImage'
import { eur } from '@/lib/format'
import { MOTION } from '@/lib/motion'

/** Ordinateur avec souris : seul cas où la 2e photo apparaît au survol */
const HOVER = '(hover: hover) and (pointer: fine)'

export default function ProductCard({ product: p, priority = false }: { product: Product; priority?: boolean }) {
  const { addItem } = useCart()
  const { fly, toast } = useUI()
  const [ok, setOk] = useState(false)
  const ph = useRef<HTMLAnchorElement>(null)
  const price = priceOf(p)
  const href = `/boutique/${p.slug}`
  const showAr = !p.isBundle
  // 2e photo (même cadre noyer que la première), seulement si le tableau en a une
  const second = galleryOf(p, 'noyer').find((src) => src !== p.cover)
  const [hover, setHover] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!second) return
    const mq = window.matchMedia(HOVER)
    const update = () => setHover(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [second])

  const add = () => {
    addItem({ product: p, format: DEFAULT_FORMAT, isLot: false, quantity: 1, unitPrice: price, frameColor: WOODS.noyer.label })
    trackAddToCart({
      productId: p.id,
      productName: p.nameFr,
      format: FORMATS[DEFAULT_FORMAT],
      price,
      quantity: 1,
      frameColor: WOODS.noyer.label,
    })
    fly(shownCardImage(ph.current))
    toast(`${p.name} ajouté · cadre noyer`)
    setOk(true)
    setTimeout(() => setOk(false), MOTION.addedReset)
  }

  return (
    <article className="card">
      <div className="media">
        <Link ref={ph} className="ph" href={href} aria-label={`${p.name}, ${p.subtitle}, ${eur(price)}`}>
          <Image src={p.cover} alt="" fill sizes="(max-width: 899px) 50vw, 280px" priority={priority} />
          {hover && second && (
            <Image
              className={`alt${ready ? ' ready' : ''}`}
              src={second}
              alt=""
              fill
              sizes="280px"
              onLoad={() => setReady(true)}
            />
          )}
          {p.isBundle && p.bundleSize && <span className="lot">Lot de {p.bundleSize}</span>}
        </Link>
        <button
          className={`add${ok ? ' ok' : ''}`}
          type="button"
          data-add={p.slug}
          aria-label={`Ajouter ${p.name} au panier, cadre noyer`}
          onClick={add}
        >
          <Icon name={ok ? 'check' : 'plus'} />
        </button>
      </div>
      <Link className="meta" href={href} tabIndex={-1} aria-hidden="true">
        <div className="t1">
          <h3>{p.name}</h3>
          {showAr && (
            <span className="ar" lang="ar">
              {p.nameAr}
            </span>
          )}
        </div>
        <span className="cap">{p.subtitle}</span>
        <span className="price">{eur(price)}</span>
      </Link>
    </article>
  )
}
