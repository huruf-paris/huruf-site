import AuMur from '../guide/AuMur'
import { getAffiche } from '@/data/affiches'
import { monthMoment, untilLine } from '@/data/moments'
import { parisDay } from '@/lib/dates'
import { fr } from '@/lib/format'

/** L'affiche Ramadan, montrée tôt sur les pages du mois. Trop tard pour le premier soir : la date devient celle de l'Aïd, puis s'efface. */
export default function MurRamadan() {
  const p = getAffiche('ramadan')
  const order = monthMoment(parisDay(Date.now()), true)
  if (!p) return null
  return (
    <AuMur product={p} title="Trente nuits, trente lunes">
      {fr(`Notre affiche Ramadan.${order ? ` ${untilLine(order, true)}` : ''}`)}
    </AuMur>
  )
}
