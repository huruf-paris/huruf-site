'use client'

import Image from '@/components/Img'
import Link from 'next/link'
import { useNow } from '../NowProvider'
import { CALENDAR } from '@/data/calendrier'
import { parisDay } from '@/lib/dates'

/** Accueil : le calendrier du Ramadan à colorier, offert. Il disparaît de lui-même après le dernier jour du mois. */
export default function FreeCalendar() {
  const { now } = useNow()
  if (parisDay(now) > CALENDAR.until) return null
  return (
    <section className="freecal" id="calendrier" aria-labelledby="calT">
      <div className="wrap">
        <Link href={CALENDAR.path} tabIndex={-1} aria-hidden="true">
          <Image src={CALENDAR.colored} alt="" width={CALENDAR.width} height={CALENDAR.height} sizes="(max-width: 899px) 40vw, 260px" />
        </Link>
        <div>
          <h2 id="calT">Un calendrier du Ramadan à colorier, gratuit</h2>
          <p>Une ville, une fenêtre par soir. À imprimer pour les enfants.</p>
          <Link className="btn" href={CALENDAR.path}>
            Voir le calendrier
          </Link>
          <p className="page-links">
            <Link className="lnk" href="/ramadan">
              Les horaires de votre ville
            </Link>
            <Link className="lnk" href="/decoration-ramadan">
              Décorer la maison
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
