import AuMur from '../guide/AuMur'
import { getAffiche } from '@/data/affiches'
import { lastOrderDay, nextMoment } from '@/data/moments'
import { dayText, parisDay } from '@/lib/dates'
import { fr } from '@/lib/format'

/** L'affiche Ramadan, montrée tôt sur les pages du mois. La date de commande s'efface toute seule une fois passée. */
export default function MurRamadan() {
  const p = getAffiche('ramadan')
  const order = nextMoment(['ramadan'], parisDay(Date.now()), true)
  if (!p) return null
  return (
    <AuMur product={p} title="Trente nuits, trente lunes">
      {fr(`Notre affiche Ramadan.${order ? ` Au mur le premier soir : commandez jusqu’au ${dayText(lastOrderDay(order, true))} inclus.` : ''}`)}
    </AuMur>
  )
}
