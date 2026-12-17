/**
 * Choix sur les cookies de mesure (Google Analytics).
 * Rien n'est chargé tant que la personne n'a pas cliqué « Accepter ».
 * « Refuser » refuse vraiment. Le choix est redemandé au bout de 13 mois.
 */
export type Consent = 'granted' | 'denied'

const KEY = 'huruf_consent'
const MAX_AGE_MS = 395 * 24 * 60 * 60 * 1000
export const CONSENT_EVENT = 'huruf:consent'
export const CONSENT_OPEN_EVENT = 'huruf:consent-open'

export function getConsent(): Consent | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const v = JSON.parse(raw) as { v?: string; t?: number }
    if ((v.v !== 'granted' && v.v !== 'denied') || typeof v.t !== 'number') return null
    if (Date.now() - v.t > MAX_AGE_MS) return null
    return v.v
  } catch {
    return null
  }
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: value, t: Date.now() }))
  } catch {
    // stockage bloqué : le choix vaut pour cette visite seulement
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }))
}

/** Rouvre le bandeau (lien « Cookies » du pied de page). */
export function openConsent() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))
}
