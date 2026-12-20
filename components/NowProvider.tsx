'use client'

import { createContext, useContext, useEffect, useState } from 'react'

interface Clock {
  now: number
  /** Vrai quand `now` est l'heure réelle du téléphone, et plus celle où la page a été fabriquée */
  live: boolean
}

const ClockContext = createContext<Clock | null>(null)

/**
 * L'heure, la même pour toute la page. Au premier affichage, c'est celle où le serveur a fabriqué la
 * page : le navigateur retrouve exactement le même texte. Juste après, c'est l'heure réelle, remise à
 * jour toutes les 30 secondes et au retour sur l'onglet.
 */
export default function NowProvider({ builtAt, children }: { builtAt: number; children: React.ReactNode }) {
  const [clock, setClock] = useState<Clock>({ now: builtAt, live: false })

  useEffect(() => {
    const tick = () => setClock({ now: Date.now(), live: true })
    const onShow = () => {
      if (!document.hidden) tick()
    }
    tick()
    const id = setInterval(tick, 30_000)
    document.addEventListener('visibilitychange', onShow)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', onShow)
    }
  }, [])

  return <ClockContext.Provider value={clock}>{children}</ClockContext.Provider>
}

export const useNow = () => {
  const clock = useContext(ClockContext)
  if (!clock) throw new Error('useNow must be used within NowProvider')
  return clock
}
