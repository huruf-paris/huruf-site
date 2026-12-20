'use client'

import { useNow } from './NowProvider'
import { AOV_MIN_ITEMS, offerAt, percentAt } from '@/lib/aov'
import { dayText } from '@/lib/dates'

/** « −10 % sur les tableaux, −15 % dès 2 articles, jusqu'au 3 janvier. » pendant une offre, sinon la remise de toute l'année. */
export default function OfferLine() {
  const { now } = useNow()
  const offer = offerAt(now)
  const many = `−${percentAt(now, AOV_MIN_ITEMS)}\u00a0% dès ${AOV_MIN_ITEMS} articles`
  return <>{offer ? `−${percentAt(now, 1)}\u00a0% sur les tableaux, ${many}, jusqu’au ${dayText(offer.lastDay)}.` : `${many}, sans code.`}</>
}
