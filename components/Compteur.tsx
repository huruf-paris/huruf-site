'use client'

import { useEffect, useState } from 'react'
import { Analytics as VercelAnalytics, type BeforeSendEvent } from '@vercel/analytics/next'
import { COUNT_EVENT, isCounted } from '@/lib/compteur'

/** Seulement l'adresse de la page : rien de ce qui suit « ? » (numéro de paiement). Et rien du tout après « Ne pas me compter ». */
const onlyPage = (e: BeforeSendEvent) => (isCounted() ? { ...e, url: e.url.split(/[?#]/)[0] } : null)

/**
 * Compte les visites sans cookie et sans rien garder dans le navigateur. Google Analytics reste à part,
 * et seulement avec accord (components/Analytics.tsx).
 * À activer une fois dans Vercel : projet, « Analytics », « Enable ».
 */
export default function Compteur() {
  const [on, setOn] = useState(false)

  useEffect(() => {
    const check = () => setOn(isCounted())
    check()
    window.addEventListener(COUNT_EVENT, check)
    return () => window.removeEventListener(COUNT_EVENT, check)
  }, [])

  return on ? <VercelAnalytics beforeSend={onlyPage} /> : null
}
