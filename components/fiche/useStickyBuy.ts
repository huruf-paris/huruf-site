'use client'

import { useEffect, useState, type RefObject } from 'react'

/**
 * Barre d'achat en bas : vrai quand le bouton principal est passé vers le haut, et que l'autre bouton
 * d'achat de la page (`other`, s'il y en a un) n'est pas à l'écran.
 */
export function useStickyBuy(main: RefObject<HTMLElement | null>, other?: string) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = main.current
    if (!el) return
    const second = other ? document.getElementById(other) : null
    let past = false
    let seen = false
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.target === el) past = !e.isIntersecting && e.boundingClientRect.top < 70
          else seen = e.isIntersecting
        })
        setOn(past && !seen)
      },
      { rootMargin: '-64px 0px 0px 0px' }
    )
    io.observe(el)
    if (second) io.observe(second)
    return () => io.disconnect()
  }, [main, other])
  return on
}
