'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from '@/components/Img'

/** Ordinateur avec souris : seul cas où la 2e photo apparaît au survol */
const HOVER = '(hover: hover) and (pointer: fine)'

interface Props {
  href: string
  /** Le nom du lien, lu à voix haute et par Google. Invisible : la carte l'écrit déjà sous la photo */
  label: string
  src: string
  second?: string
  priority?: boolean
  /** Pastilles posées dans les coins */
  children?: React.ReactNode
}

/** La photo d'une carte, tableau ou affiche : elle mène à la fiche. */
export default function CardPhoto({ href, label, src, second, priority = false, children }: Props) {
  const [hover, setHover] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!second) return
    const mq = window.matchMedia(HOVER)
    const update = () => setHover(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [second])

  return (
    <div className="media">
      <Link className="ph" href={href}>
        <Image src={src} alt="" fill sizes="(max-width: 899px) 50vw, 280px" priority={priority} fetchPriority={priority ? 'high' : undefined} />
        {hover && second && (
          <Image className={`alt${ready ? ' ready' : ''}`} src={second} alt="" fill sizes="280px" onLoad={() => setReady(true)} />
        )}
        <span className="sr">{label} </span>
        {children}
      </Link>
    </div>
  )
}
