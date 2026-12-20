'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Countdown from './Countdown'
import { useNow } from './NowProvider'
import { SHIP_ZONE } from '@/data/site'
import { AOV_MIN_ITEMS, offerAt, percentAt } from '@/lib/aov'

const pc = (rate: number) => `−${Math.round(rate * 100)}\u00a0%`

/**
 * La ligne tout en haut du site. Pendant une offre : la remise et le temps qu'il reste, en rouge.
 * Sinon : où la livraison est offerte, et le retour (cachée sur les fiches au téléphone, où c'est écrit sous le prix).
 * Du côté des affiches, la même ligne aux mêmes couleurs, avec leur remise à elles : l'offre datée porte sur les
 * tableaux, donc pas de compte à rebours ici.
 */
export default function TopBand() {
  const { now } = useNow()
  const offer = offerAt(now)
  const posters = usePathname().startsWith('/affiches')
  const deal = `−${percentAt(now, AOV_MIN_ITEMS, true)}\u00a0% dès ${AOV_MIN_ITEMS} affiches`
  const ship = `Livraison offerte ${SHIP_ZONE}`

  if (!offer) return <div className="bar-top">{posters ? `${deal} · ${ship}` : `${ship} · Retour sous 14 jours`}</div>
  if (posters)
    return (
      <Link className="bar-top offer" href="/affiches">
        <b>{deal}</b>
        <span className="cd">{ship}</span>
      </Link>
    )

  return (
    <Link className="bar-top offer" href="/boutique">
      <b>
        {pc(offer.one)} sur les tableaux, {pc(offer.many)} dès {AOV_MIN_ITEMS}
      </b>
      <Countdown end={offer.end} lastDay={offer.lastDay} />
    </Link>
  )
}
