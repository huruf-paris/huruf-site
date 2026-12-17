'use client'

import Icon from '../Icon'
import { useUI } from '../UIProvider'

/** Copie le code de bienvenue. */
export default function CopyCode({ code }: { code: string }) {
  const { toast } = useUI()
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      toast(`Code ${code} copié`)
    } catch {
      toast(`Notez le code : ${code}`)
    }
  }
  return (
    <button className="btn" type="button" data-copy={code} onClick={copy}>
      <Icon name="copy" />
      Copier
    </button>
  )
}
