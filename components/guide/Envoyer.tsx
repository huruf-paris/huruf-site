'use client'

import { useEffect, useRef, useState } from 'react'
import Icon from '../Icon'
import { useUI } from '../UIProvider'

/**
 * Une image à envoyer : sur un téléphone, c'est l'image elle-même qui part, dans WhatsApp ou Messages, et pas un lien.
 * Ailleurs (ordinateur, application qui ne sait pas partager une image), on l'enregistre. Rien d'extérieur n'est chargé.
 */
export default function Envoyer({ file, children }: { file: string; children: string }) {
  const { toast } = useUI()
  const [phone, setPhone] = useState(false)
  const image = useRef<Promise<File> | null>(null)
  const name = file.slice(file.lastIndexOf('/') + 1)

  useEffect(() => {
    const test = new File([''], 'carte.jpg', { type: 'image/jpeg' })
    setPhone(matchMedia('(pointer: coarse)').matches && Boolean(navigator.canShare?.({ files: [test] })))
  }, [])

  // Gardée après le premier toucher : un second envoi part tout de suite
  const load = () => {
    image.current ??= fetch(file).then(async (r) => {
      if (!r.ok) throw new Error(String(r.status))
      return new File([await r.blob()], name, { type: 'image/jpeg' })
    })
    return image.current
  }

  const send = async () => {
    try {
      const files = [await load()]
      await navigator.share({ files })
    } catch (e) {
      const why = e instanceof Error ? e.name : ''
      // La personne a refermé le menu
      if (why === 'AbortError') return
      // Réseau lent : le téléphone n'ouvre plus le menu tout seul, mais l'image est là
      if (why === 'NotAllowedError') return toast('L’image est prête : touchez encore une fois')
      image.current = null
      toast('L’image n’est pas arrivée. Réessayez.')
    }
  }

  const save = { href: file, download: name }
  if (!phone)
    return (
      <span className="envoi">
        <a className="btn ghost" {...save}>
          <Icon name="down" />
          Enregistrer
        </a>
      </span>
    )
  return (
    <span className="envoi">
      <button className="btn" type="button" onPointerDown={() => void load().catch(() => {})} onClick={send}>
        <Icon name="share" />
        {children}
      </button>
      <a className="lnk" {...save}>
        Enregistrer
      </a>
    </span>
  )
}

/** Copie un message tout prêt */
export function Copier({ text }: { text: string }) {
  const { toast } = useUI()
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      toast('Message copié')
    } catch {
      toast('Gardez le doigt sur le texte pour le copier')
    }
  }
  return (
    <button className="copier" type="button" onClick={copy}>
      <Icon name="copy" />
      Copier
    </button>
  )
}
