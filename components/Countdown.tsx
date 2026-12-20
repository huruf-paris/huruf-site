'use client'

import { useEffect, useState } from 'react'
import { dayText, leftParts } from '@/lib/dates'
import { reducedMotion } from '@/lib/motion'

const two = (n: number) => String(n).padStart(2, '0')

/**
 * Le temps qu'il reste, seconde par seconde, jusqu'à une vraie fin : la même pour tout le monde,
 * jamais relancée. La page fabriquée par le serveur montre la date, le téléphone la remplace par le chrono.
 */
export default function Countdown({ end, lastDay, big = false }: { end: number; lastDay: string; big?: boolean }) {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const id = setInterval(tick, reducedMotion() ? 60_000 : 1000)
    return () => clearInterval(id)
  }, [])

  const until = `jusqu’au ${dayText(lastDay)}`
  if (now === null) return <span className={big ? 'cd big wait' : 'cd'}>{until}</span>

  const { d, h, m, s } = leftParts(end, now)
  if (!big) {
    return (
      <span className="cd">
        <span className="sr">{until} à minuit</span>
        <span aria-hidden="true">
          {d > 0 && `${d}\u00a0j `}
          {two(h)}:{two(m)}:{two(s)}
        </span>
      </span>
    )
  }
  const parts: [number, string][] = [
    [d, d > 1 ? 'jours' : 'jour'],
    [h, 'heures'],
    [m, 'minutes'],
    [s, 'secondes'],
  ]
  return (
    <span className="cd big">
      <span className="sr">{until} à minuit</span>
      {parts.map(([n, label]) => (
        <span key={label} aria-hidden="true">
          <b>{two(n)}</b>
          <small>{label}</small>
        </span>
      ))}
    </span>
  )
}
