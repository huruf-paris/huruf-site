'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CONSENT_OPEN_EVENT, getConsent, setConsent } from '@/lib/consent'

/**
 * Bandeau cookies. Google Analytics n'est chargé qu'après « Accepter ».
 * « Refuser » refuse vraiment : rien n'est chargé ni envoyé.
 * Compact et en haut de l'écran sur téléphone, en bas à gauche sur ordinateur :
 * il ne cache jamais le prix, le choix du bois ni « Ajouter au panier », et le
 * reste de la page fonctionne sans le fermer. Les deux boutons ont le même poids.
 */
export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (getConsent() === null) setVisible(true)
    const open = () => setVisible(true)
    window.addEventListener(CONSENT_OPEN_EVENT, open)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open)
  }, [])

  if (!visible) return null

  const choose = (v: 'granted' | 'denied') => {
    setConsent(v)
    setVisible(false)
  }

  return (
    <div className="consent" id="consent" role="region" aria-label="Cookies">
      <p>
        Pouvons-nous mesurer les visites avec Google Analytics ?{' '}
        <Link href="/mentions-legales#cookies">En savoir plus</Link>
      </p>
      <div className="two">
        <button className="btn ghost" type="button" data-consent="denied" onClick={() => choose('denied')}>
          Refuser
        </button>
        <button className="btn ghost" type="button" data-consent="granted" onClick={() => choose('granted')}>
          Accepter
        </button>
      </div>
    </div>
  )
}
