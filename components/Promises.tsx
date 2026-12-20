import Icon from './Icon'
import { SHIP_ZONE } from '@/data/site'
import { shipDays } from '@/lib/dates'

export default function Promises({ posters = false }: { posters?: boolean }) {
  const list: ['truck' | 'clock' | 'back', string][] = [
    ['truck', `Livraison offerte ${SHIP_ZONE}`],
    ['clock', `${posters ? 'Affiches expédiées' : 'Tableaux expédiés'} sous ${shipDays(posters)}`],
    ['back', 'Retour sous 14 jours'],
  ]
  return (
    <div className="promises">
      {list.map(([i, t]) => (
        <div className="promise" key={t}>
          <Icon name={i} />
          <span>{t}</span>
        </div>
      ))}
    </div>
  )
}
