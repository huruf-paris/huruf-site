'use client'

import Link from 'next/link'
import AddButton from './AddButton'
import Photos from './Photos'
import Price, { Cut } from './Price'
import { perPiece, photosOf, type ReadyPair } from '@/data/pairs'
import { eur, eurShort } from '@/lib/format'

/** Un duo composé, présenté comme un lot : le bouton ajoute les deux tableaux. */
export default function DuoCard({ duo }: { duo: ReadyPair }) {
  const names = duo.products.map((p) => p.name).join(' et ')
  const href = `/idees-cadeaux#${duo.idea}`

  return (
    <article className="card" data-item>
      <div className="media">
        <Link className="ph" href={href}>
          <Photos srcs={photosOf(duo.lot ? [duo.lot] : duo.products, 'noyer')} sizes="(max-width: 899px) 50vw, 280px" />
          <span className="sr">{`${names}, ${duo.title}, ${eur(duo.price)} les deux `}</span>
          <span className="lot">Duo</span>
          <Cut now={duo.price} was={duo.was} />
        </Link>
      </div>
      <Link className="meta" href={href} tabIndex={-1} aria-hidden="true">
        <div className="t1">
          <h3>{names}</h3>
        </div>
        <span className="cap">{duo.title}</span>
        <Price now={duo.price} was={duo.was} />
        <span className="per">{eurShort(perPiece(duo.price, duo.pieces))} le tableau</span>
      </Link>
      <AddButton
        products={duo.lot ? [duo.lot] : duo.products}
        list="Duo boutique"
        data-add-duo={duo.id}
        aria-label={`Ajouter ${names} au panier, cadres noyer`}
      >
        Ajouter les deux
      </AddButton>
    </article>
  )
}
