'use client'

import { useEffect, useState } from 'react'
import Script from 'next/script'
import { CONSENT_EVENT, getConsent } from '@/lib/consent'
import { CLEAN_EVENT, GA_ID, canMeasure, initGtag } from '@/lib/analytics'

/** Efface les cookies de Google Analytics (_ga, _ga_XXXX) quand la personne retire son accord. */
function removeGaCookies() {
  const host = window.location.hostname
  const domains = ['', host, `.${host.replace(/^www\./, '')}`]
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim()
    if (!name.startsWith('_ga')) return
    domains.forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`
    })
  })
}

/** Charge Google Analytics seulement après « Accepter » dans le bandeau cookies. */
export default function Analytics() {
  const [granted, setGranted] = useState(false)

  useEffect(() => {
    const check = () => {
      const w = window as unknown as Record<string, unknown>
      if (getConsent() === 'granted') {
        w[`ga-disable-${GA_ID}`] = false
      } else if (window.__hurufGa) {
        // Accord retiré pendant la visite : plus rien n'est envoyé
        w[`ga-disable-${GA_ID}`] = true
        window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
        removeGaCookies()
      }
      setGranted(canMeasure())
    }
    check()
    window.addEventListener(CONSENT_EVENT, check)
    window.addEventListener(CLEAN_EVENT, check)
    return () => {
      window.removeEventListener(CONSENT_EVENT, check)
      window.removeEventListener(CLEAN_EVENT, check)
    }
  }, [])

  useEffect(() => {
    if (granted) initGtag()
  }, [granted])

  if (!granted) return null
  return <Script id="ga4" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
}
