'use client'

import { Fragment, useState } from 'react'
import Link from 'next/link'
import { useNow } from './NowProvider'
import AddButton from './AddButton'
import Photos from './Photos'
import Price, { Cut } from './Price'
import WoodPicker from './WoodPicker'
import { hrefOf, priceOf, showsWood, type Wood } from '@/data/products'
import { SHIP_ZONE, WOODS } from '@/data/site'
import { ideaHref, ideaPhotos, type ReadyIdea } from '@/data/ideas'
import { perPiece } from '@/data/pairs'
import { percentAt } from '@/lib/aov'
import { eur, eurShort } from '@/lib/format'

const NB = ['', 'Un tableau', 'Deux tableaux', 'Trois tableaux']

/**
 * Une idée cadeau : la situation, le mot, le prix, et l'ajout au panier en un appui. `alone` : sur la page de cette idée,
 * où la situation est déjà le titre et où les affiches ont leur propre rangée.
 */
export default function GiftSection({ idea, priority = false, alone = false }: { idea: ReadyIdea; priority?: boolean; alone?: boolean }) {
  const { now } = useNow()
  const [wood, setWood] = useState<Wood>('noyer')
  const { products, pieces, duo } = idea
  const real = showsWood(products[0], wood)

  return (
    <section className="gift" id={idea.id} aria-labelledby={`${idea.id}-t`} data-item>
      <div className="gift-img">
        <Photos srcs={ideaPhotos(idea, wood)} alts={products.map((p) => `${p.name}, calligraphie arabe encadrée`)} sizes="(max-width: 899px) 100vw, 560px" priority={priority} />
      </div>
      <div className="gift-txt">
        <h2 id={`${idea.id}-t`}>{alone ? `Notre choix\u00a0: ${idea.names}` : idea.title}</h2>
        <p>{idea.text}</p>
        <p className="gift-what">
          {!alone && <b>{idea.names}</b>}
          <span>
            {NB[pieces]} 30 × 40 cm, {pieces > 1 ? 'cadres inclus' : 'cadre inclus'}, livraison offerte {SHIP_ZONE}
          </span>
        </p>
        <p className="gift-price">
          <Price now={idea.price} was={idea.was} />
          <Cut now={idea.price} was={idea.was} />
          {duo && !duo.lot && (
            <small>
              {products.map((p) => `${p.name} ${eur(priceOf(p, now))}`).join(' + ')}, moins {percentAt(now, 2)}&nbsp;%
            </small>
          )}
          {pieces === 3 && <small>{eurShort(perPiece(idea.price, 3))} le tableau</small>}
        </p>
        {alone ? idea.orders.map((o) => <p className="gift-by" key={o}>{o}</p>) : idea.order && <p className="gift-by">{idea.order}</p>}
        <WoodPicker wood={wood} onPick={setWood} />
        <AddButton className="btn block" products={duo?.lot ? [duo.lot] : products} wood={wood} list="Idées cadeaux" data-gift={idea.id}>
          {pieces === 1 ? 'Ajouter au panier' : pieces === 2 ? 'Ajouter les deux' : 'Ajouter les trois'}
        </AddButton>
        {!real && (
          <p className="small">
            {duo && !duo.lot ? 'Les photos agrandissent ces tableaux et montrent' : `La photo agrandit ${pieces > 1 ? 'ces tableaux' : 'ce tableau'} et montre`} un autre cadre. {pieces > 1 ? 'Les vôtres mesurent' : 'Le vôtre mesure'} 30 × 40 cm, en{' '}
            {WOODS[wood].label.toLowerCase()}.
          </p>
        )}
        <p className="gift-links">
          {products.map((p) => (
            <Link className="lnk" key={p.id} href={`/boutique/${p.slug}`}>
              Voir {p.isBundle ? 'le trio' : p.name}
            </Link>
          ))}
          {!alone && (
            <Link className="lnk" href={ideaHref(idea)}>
              Conseils et mots pour la carte
            </Link>
          )}
        </p>
        {!alone && idea.posters.length > 0 && (
          <p className="gift-posters">
            En affiche, sans cadre&nbsp;:{' '}
            {idea.posters.map((p, i) => (
              <Fragment key={p.id}>
                {i > 0 && ', '}
                <Link className="lnk" href={hrefOf(p)}>
                  {p.name}
                </Link>
              </Fragment>
            ))}
          </p>
        )}
      </div>
    </section>
  )
}
