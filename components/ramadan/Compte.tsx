'use client'

import { useNow } from '../NowProvider'
import { nights, RAMADAN } from '@/data/ramadan'
import { parisDay } from '@/lib/dates'

/** « Il commence dans 46 jours », puis « Aujourd'hui, 5e jour », puis rien. Une vraie date, la même pour tout le monde. */
export default function Compte() {
  const { now, live } = useNow()
  const day = parisDay(now)
  if (!live || day > RAMADAN.aid) return <p className="nextif empty" aria-hidden="true" />
  if (day < RAMADAN.first) {
    const n = nights(day, RAMADAN.first)
    return (
      <p className="nextif">
        <span>Il commence dans</span>
        <b className="t">
          {n}
          {'\u00a0'}jour{n > 1 && 's'}
        </b>
      </p>
    )
  }
  if (day === RAMADAN.aid) return <p className="nextif"><b>Aïd moubarak</b></p>
  const n = nights(RAMADAN.first, day) + 1
  return (
    <p className="nextif">
      <span>Aujourd’hui</span>
      <b>
        {n}
        {n === 1 ? 'er' : 'e'} jour
      </b>
    </p>
  )
}
