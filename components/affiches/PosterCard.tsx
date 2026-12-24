'use client'

import Link from 'next/link'
import CardPhoto from '../CardPhoto'
import { useNow } from '../NowProvider'
import Price from '../Price'
import PosterCut from './PosterCut'
import { startPrice, unitsPrice } from '@/data/affiches'
import { perPiece } from '@/data/pairs'
import { formatsOf, hrefOf, type Product } from '@/data/products'
import { offerAt } from '@/lib/aov'
import { eur, eurShort } from '@/lib/format'

/** Une affiche sans cadre, ou un lot : la même carte qu'un tableau. La taille se choisit sur la fiche, pas d'ajout direct ici. */
export default function PosterCard({ product: p, priority = false }: { product: Product; priority?: boolean }) {
  const { now } = useNow()
  const sale = Boolean(offerAt(now))
  const href = hrefOf(p)
  const from = startPrice(p)
  // Un lot barre la somme de ses affiches à l'unité, dans la même taille
  const was = sale ? unitsPrice([p], formatsOf(p)[0]) : from

  return (
    <article className="card sq" data-item>
      <CardPhoto
        href={href}
        label={`${p.nameFr}, ${p.subtitle}, sans cadre, dès ${eur(from)}`}
        src={p.cover}
        second={p.images[1]}
        priority={priority}
      >
        {p.bundleSize && <span className="lot">{p.bundleSize === 2 ? 'Duo' : `Lot de ${p.bundleSize}`}</span>}
        <PosterCut price={from} was={was} now={now} />
      </CardPhoto>
      <Link className="meta" href={href} tabIndex={-1} aria-hidden="true">
        <div className="t1">
          <h3>{p.name}</h3>{' '}
          {p.nameAr && (
            <span className="ar" lang="ar">
              {p.nameAr}
            </span>
          )}
        </div>
        <span className="cap">{p.subtitle}</span> <Price now={from} was={was} hot={sale} from />{' '}
        <span className="per">sans cadre{p.bundleSize && `, ${eurShort(perPiece(from, p.bundleSize))} l’affiche`}</span>
      </Link>
      <Link className="btn ghost" href={href} aria-label={`Choisir la taille, ${p.nameFr}`}>
        Choisir la taille
      </Link>
    </article>
  )
}
