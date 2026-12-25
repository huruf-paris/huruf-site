'use client'

import Link from 'next/link'
import { useNow } from '../NowProvider'
import { lastOrderDay, nextMoment } from '@/data/moments'
import { dayText, parisDay } from '@/lib/dates'

/** Où mène la ligne, et comment on nomme le moment */
const MOMENT: Record<string, [string, string]> = {
  ramadan: ['Pour le Ramadan', '/decoration-ramadan'],
  aid: ['Pour l’Aïd', '/idees-cadeaux/ramadan-aid'],
  meres: ['Pour la fête des mères', '/idees-cadeaux/parents'],
}

/** Sous le bouton de l'accueil : le dernier jour pour commander un tableau et l'avoir à temps, en France. Rien quand aucun moment n'approche. */
export default function OrderBy() {
  const { now } = useNow()
  const m = nextMoment(Object.keys(MOMENT), parisDay(now))
  if (!m) return null
  const [name, href] = MOMENT[m.id]
  return (
    <Link className="hero-by" href={href}>
      {name}, commandez jusqu’au {dayText(lastOrderDay(m))}
    </Link>
  )
}
