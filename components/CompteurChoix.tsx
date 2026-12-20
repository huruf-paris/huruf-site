'use client'

import { useEffect, useState } from 'react'
import { isOptedOut, setOptedOut } from '@/lib/compteur'

/** « Ne pas me compter » : mentions légales, §5 */
export default function CompteurChoix() {
  const [out, setOut] = useState(false)
  useEffect(() => setOut(isOptedOut()), [])

  return (
    <span aria-live="polite">
      {out && 'C’est noté, vos visites ne sont plus comptées sur cet appareil. '}
      <button
        type="button"
        className="linkbtn lnk"
        data-compteur={out ? 'oui' : 'non'}
        onClick={() => {
          setOptedOut(!out)
          setOut(!out)
        }}
      >
        {out ? 'Me compter à nouveau' : 'Ne pas me compter'}
      </button>
    </span>
  )
}
