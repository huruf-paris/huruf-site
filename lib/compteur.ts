import { SITE_URL } from './seo'

/**
 * Le compteur de visites sans cookie (Vercel Web Analytics). Il compte tout le monde, même sans « Accepter ».
 * La règle : le dire, et laisser chacun s'y opposer ; les deux sont dans les mentions légales, §5.
 */
const KEY = 'huruf_compteur'
export const COUNT_EVENT = 'huruf:compteur'

/** Stockage bloqué : le choix vaut au moins pour cette visite */
let chosen: boolean | null = null

export function isOptedOut(): boolean {
  if (chosen !== null) return chosen
  try {
    return localStorage.getItem(KEY) === 'non'
  } catch {
    return false
  }
}

export function setOptedOut(out: boolean) {
  chosen = out
  try {
    if (out) localStorage.setItem(KEY, 'non')
    else localStorage.removeItem(KEY)
  } catch {
    // voir `chosen`
  }
  window.dispatchEvent(new Event(COUNT_EVENT))
}

/**
 * Les robots qui ouvrent la page comme un vrai téléphone : le contrôle d'une page dans Google, l'aperçu d'un lien par
 * Meta. Ils arrivaient dans les visites, depuis les États-Unis.
 */
const ROBOT = /Google-InspectionTool|Googlebot|bingbot|facebookexternalhit|meta-externalagent/i

/** Le vrai site seulement : ni les essais sur l'ordinateur, ni les aperçus de Vercel, ni les robots */
export const isCounted = () => window.location.hostname === new URL(SITE_URL).hostname && !ROBOT.test(navigator.userAgent) && !isOptedOut()
