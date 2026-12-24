'use client'

import { useEffect, useRef, useState } from 'react'
import Image from '@/components/Img'
import type { Wood } from '@/data/products'
import { WOODS, WOOD_KEYS } from '@/data/site'
import { MOTION, reducedMotion } from '@/lib/motion'

/**
 * « Le cadre est inclus » : une seule démonstration quand on arrive dessus, ensuite on touche.
 * Les deux photos d'origine de Salam (salam-1 et salam-2), coupées au même endroit : seul le bois change.
 */
export default function FrameDemo() {
  const [wood, setWood] = useState<Wood>('noyer')
  const stage = useRef<HTMLDivElement>(null)
  const touched = useRef(false)

  useEffect(() => {
    const el = stage.current
    if (!el) return
    let done = false
    const timers: ReturnType<typeof setTimeout>[] = []
    const io = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting || done || touched.current || reducedMotion()) return
        done = true
        io.disconnect()
        timers.push(
          setTimeout(() => !touched.current && setWood('naturel'), MOTION.demoToNaturel),
          setTimeout(() => !touched.current && setWood('noyer'), MOTION.demoBackToNoyer)
        )
      },
      { threshold: 0.6 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [])

  const pick = (w: Wood) => {
    touched.current = true
    setWood(w)
  }

  return (
    <>
      <div className="stage-band">
        <div className="stage" id="stage" ref={stage}>
          <Image
            src="/images/products/cadre-noyer.webp"
            alt="Salam dans le cadre noyer"
            data-w="noyer"
            className={wood === 'noyer' ? undefined : 'off'}
            fill
            sizes="(max-width: 899px) 64vw, 340px"
          />
          <Image
            src="/images/products/cadre-naturel.webp"
            alt="Salam dans le cadre bois naturel"
            data-w="naturel"
            className={wood === 'naturel' ? undefined : 'off'}
            fill
            sizes="(max-width: 899px) 64vw, 340px"
          />
        </div>
      </div>
      <div className="sand">
        <div className="woods" role="group" aria-label="Teinte du cadre">
          {WOOD_KEYS.map((k) => (
            <button key={k} type="button" data-stage={k} aria-pressed={wood === k} onClick={() => pick(k)}>
              <span className="cap">{WOODS[k].label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
