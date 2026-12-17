import Icon from './Icon'

export default function Promises() {
  const list: ['truck' | 'clock' | 'back', string][] = [
    ['truck', 'Livraison offerte'],
    ['clock', 'Expédié sous 3 à 5 jours'],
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
