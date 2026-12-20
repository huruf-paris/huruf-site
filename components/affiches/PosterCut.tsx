import { Cut } from '../Price'
import { AOV_MIN_ITEMS, offerAt, percentAt } from '@/lib/aov'

/**
 * La pastille rouge d'une affiche, pendant une offre, au même endroit que celle des tableaux : ce que l'on
 * gagne sur le prix à l'unité pour un lot, et la remise dès 2 articles pour une affiche seule.
 */
export default function PosterCut({ price, was, now }: { price: number; was: number; now: number }) {
  if (!offerAt(now)) return null
  if (was > price) return <Cut now={price} was={was} />
  return (
    <span className="pct">
      −{percentAt(now, AOV_MIN_ITEMS, true)}&nbsp;% dès {AOV_MIN_ITEMS}
    </span>
  )
}
