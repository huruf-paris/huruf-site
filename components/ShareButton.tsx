'use client'

import Icon from './Icon'
import { useUI } from './UIProvider'
import { SITE_URL } from '@/lib/seo'

/** Envoie la page à un proche : le menu de partage du téléphone, ou le lien copié sur ordinateur. Rien d'extérieur n'est chargé. */
export default function ShareButton({ path, text, children }: { path: string; text: string; children: React.ReactNode }) {
  const { toast } = useUI()
  const url = `${SITE_URL}${path}`
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ text, url })
        return
      } catch (e) {
        // La personne a refermé le menu de partage
        if (e instanceof Error && e.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      toast('Lien copié')
    } catch {
      toast(url)
    }
  }
  return (
    <button className="btn ghost block" type="button" data-partage={path} onClick={share}>
      <Icon name="share" />
      {children}
    </button>
  )
}
