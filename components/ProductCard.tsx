'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Icon from './Icon'
import { useUI } from './UIProvider'
import { useCart } from '@/context/CartContext'
import { DEFAULT_FORMAT, FORMATS, priceOf, type Product } from '@/data/products'
import { WOODS } from '@/data/site'
import { trackAddToCart } from '@/lib/analytics'
import { eur } from '@/lib/format'
import { MOTION } from '@/lib/motion'

export default function ProductCard({ product: p, priority = false }: { product: Product; priority?: boolean }) {
  const { addItem } = useCart()
  const { fly, toast } = useUI()
  const [ok, setOk] = useState(false)
  const img = useRef<HTMLImageElement>(null)
  const price = priceOf(p)
  const href = `/boutique/${p.slug}`
  const showAr = !p.isBundle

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
    fly(img.current)
    toast(`${p.name} ajouté · cadre noyer`)
    setOk(true)
    setTimeout(() => setOk(false), MOTION.addedReset)
  }

  return (
    <article className="card">
      <div className="media">
        <Link className="ph" href={href} aria-label={`${p.name}, ${p.subtitle}, ${eur(price)}`}>
          <Image
            ref={img}
            src={p.cover}
            alt=""
            fill
            sizes="(max-width: 899px) 50vw, 280px"
            priority={priority}
          />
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
