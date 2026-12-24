'use client'

import Link from 'next/link'
import Image from '@/components/Img'
import AddButton from '../AddButton'
import Price, { Cut } from '../Price'
import { useNow } from '../NowProvider'
import { listedProducts, priceOf } from '@/data/products'
import { perPiece } from '@/data/pairs'
import { priceNow } from '@/lib/aov'
import { eurShort } from '@/lib/format'

/** Le mur vide : le trio est la réponse, pas une remise de plus. */
export default function EmptyWall() {
  const { now } = useNow()
  const trio = listedProducts().find((p) => p.bundleSize === 3)
  if (!trio) return null
  const { now: price, was } = priceNow(priceOf(trio, now), now)
  return (
    <section className="lots" id="remise" data-item aria-labelledby="murT">
      <div className="lots-in">
        <Link className="lots-img" href={`/boutique/${trio.slug}`} tabIndex={-1} aria-hidden="true">
          <Image src={trio.cover} alt="" fill sizes="(max-width: 899px) 100vw, 552px" />
        </Link>
        <div className="lots-txt">
          <h2 id="murT">Le mur est vide depuis des mois ?</h2>
          <p>Trois tableaux assortis, une seule commande, et c’est fait.</p>
          <p className="lots-p">
            <Price now={price} was={was} />
            <Cut now={price} was={was} />
            <small>{eurShort(perPiece(price, 3))} le tableau, cadres compris</small>
          </p>
          <div className="lots-go">
            <AddButton className="btn" products={[trio]} list="Mur vide" data-add-wall>
              Ajouter les trois
            </AddButton>
            <Link className="lnk" href="/boutique/lots">
              Voir tous les lots
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
