'use client'

import Link from 'next/link'
import CopyCode from './CopyCode'
import Countdown from '../Countdown'
import OfferLine from '../OfferLine'
import { useNow } from '../NowProvider'
import { WELCOME_CODE } from '@/data/site'
import { offerAt } from '@/lib/aov'
import { addDays, dayText } from '@/lib/dates'

/**
 * Fin de l'accueil. Pendant une offre : le jour où les prix remontent, et le temps qu'il reste.
 * Sinon, le code de bienvenue. Les deux ensemble tromperaient : le code ne s'ajoute pas à une remise
 * automatique, et la page de paiement ne le demande alors pas.
 */
export default function LastCall() {
  const { now } = useNow()
  const offer = offerAt(now)

  if (offer) {
    return (
      <section className="last" id="fin" aria-labelledby="finT">
        <div className="wrap">
          <h2 className="h2" id="finT">
            Le {dayText(addDays(offer.lastDay, 1))}, les prix remontent
          </h2>
          <p>
            <OfferLine />
          </p>
          <Countdown end={offer.end} lastDay={offer.lastDay} big />
          <Link className="btn" href="/boutique">
            Choisir mon tableau
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="welcome" id="bienvenue">
      <div className="wrap">
        <div>
          <h2 className="h2">−10 % sur votre première commande</h2>
          <p className="sub" style={{ marginTop: 6 }}>
            Avec ce code, au moment du paiement.
          </p>
        </div>
        <div className="ticket">
          <b>{WELCOME_CODE}</b>
          <CopyCode code={WELCOME_CODE} />
        </div>
      </div>
    </section>
  )
}
