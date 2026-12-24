'use client'

import Link from 'next/link'
import AddButton from './AddButton'
import CardPhoto from './CardPhoto'
import Price, { Cut } from './Price'
import { useNow } from './NowProvider'
import { galleryOf, priceOf, type Product } from '@/data/products'
import { perPiece } from '@/data/pairs'
import { priceNow } from '@/lib/aov'
import { eur, eurShort } from '@/lib/format'

export default function ProductCard({ product: p, priority = false }: { product: Product; priority?: boolean }) {
  const { now } = useNow()
  const { now: price, was } = priceNow(priceOf(p, now), now)
  const href = `/boutique/${p.slug}`
  // 2e photo (même cadre noyer que la première), seulement si le tableau en a une
  const second = galleryOf(p, 'noyer').find((src) => src !== p.cover)

  return (
    <article className="card" data-item>
      <CardPhoto href={href} label={`${p.name}, ${p.subtitle}, ${eur(price)}`} src={p.cover} second={second} priority={priority}>
        {p.isBundle && p.bundleSize && <span className="lot">Lot de {p.bundleSize}</span>}
        <Cut now={price} was={was} />
      </CardPhoto>
      <Link className="meta" href={href} tabIndex={-1} aria-hidden="true">
        <div className="t1">
          <h3>{p.name}</h3>{' '}
          {!p.isBundle && (
            <span className="ar" lang="ar">
              {p.nameAr}
            </span>
          )}
        </div>
        <span className="cap">{p.subtitle}</span> <Price now={price} was={was} />{' '}
        {p.bundleSize && <span className="per">{eurShort(perPiece(price, p.bundleSize))} le tableau</span>}
      </Link>
      <AddButton products={[p]} list="Carte" data-add={p.slug} aria-label={`Ajouter ${p.name} au panier, cadre noyer`} />
    </article>
  )
}
