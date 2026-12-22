'use client'

import { useEffect, useState } from 'react'
import { Analytics as VercelAnalytics, type BeforeSendEvent } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { COUNT_EVENT, isCounted } from '@/lib/compteur'

/** Seulement l'adresse de la page : rien de ce qui suit « ? » (numéro de paiement). Et rien du tout après « Ne pas me compter ». */
const onlyPage = (e: BeforeSendEvent) => (isCounted() ? { ...e, url: e.url.split(/[?#]/)[0] } : null)
const onlyPageSpeed = <T extends { url: string }>(e: T) => (isCounted() ? { ...e, url: e.url.split(/[?#]/)[0] } : null)

/**
 * Compte les visites sans cookie et sans rien garder dans le navigateur. Google Analytics reste à part,
 * et seulement avec accord (components/Analytics.tsx).
 * À activer une fois dans Vercel : projet, « Analytics », « Enable ».
 * Même règle pour la mesure de vitesse (Vercel Speed Insights) : temps d'affichage des pages chez les vrais visiteurs,
 * sans cookie, et rien après « Ne pas me compter ».
 */
export default function Compteur() {
  const [on, setOn] = useState(false)

  useEffect(() => {
    const check = () => setOn(isCounted())
    check()
    window.addEventListener(COUNT_EVENT, check)
    return () => window.removeEventListener(COUNT_EVENT, check)
  }, [])

  if (!on) return null
  return (
    <>
      <VercelAnalytics beforeSend={onlyPage} />
      <SpeedInsights beforeSend={onlyPageSpeed} />
    </>
  )
}
