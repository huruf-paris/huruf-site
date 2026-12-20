'use client'

import Icon from '../Icon'
import { useNow } from '../NowProvider'
import { offerAt } from '@/lib/aov'
import { addDays, dayText, leftText, midnightAfter, parisDay, sameShipUntil, shipBy } from '@/lib/dates'
import { eur } from '@/lib/format'

interface Props {
  price: number
  /** Le prix du lendemain de l'offre */
  later?: number
  /** Affiches : leur remise, qui n'a pas de date de fin */
  deal?: string
  /** Affiches : imprimées à la commande, elles partent un peu plus tard */
  poster?: boolean
}

/**
 * Juste sous le bouton d'achat : pourquoi maintenant. Deux vrais délais, rien d'autre :
 * le jour où le prix remonte (lib/aov.ts), et celui où le colis part (lib/dates.ts).
 * Une affiche n'a pas de prix qui remonte : sa première ligne dit la remise, jamais une fausse date.
 */
export default function Deadline({ price, later, deal, poster }: Props) {
  const { now, live } = useNow()
  const offer = offerAt(now)
  const today = parisDay(now)
  const until = sameShipUntil(today, poster)
  const back = offer && later && later > price ? addDays(offer.lastDay, 1) : undefined

  return (
    <div className={`soon${back || (deal && offer) ? ' hot' : ''}`}>
      {offer && back && later && (
        <p>
          <Icon name="clock" />
          <span>
            {live ? (
              <>
                Encore <b>{leftText(offer.end, now)}</b> à ce prix.
              </>
            ) : (
              <>Dernier jour à ce prix : le {dayText(offer.lastDay)}.</>
            )}{' '}
            Le {dayText(back)}, ce sera {eur(later)}.
          </span>
        </p>
      )}
      {deal && (
        <p>
          <Icon name="bag" />
          <span>{deal}</span>
        </p>
      )}
      <p>
        <Icon name="truck" />
        <span>
          {today === until ? 'Commandé aujourd’hui' : `Commandé d’ici au ${dayText(until)}`}, envoyé au plus tard le {dayText(shipBy(today, poster))}.
        </span>
      </p>
    </div>
  )
}
