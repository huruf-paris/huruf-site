'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Icon from '../Icon'

/**
 * Film d'accueil : muet, en boucle, lu dans la page (playsinline), avec un
 * bouton pause (il dure plus de 5 secondes). Arrêté si le téléphone demande
 * moins d'animations. L'image du début est préchargée en priorité.
 *
 * La vidéo est écrite en HTML brut : React n'écrit pas l'attribut « muted »
 * dans la page envoyée par le serveur, et sans lui le film ne démarrerait
 * qu'après le chargement du JavaScript.
 */
const VIDEO_HTML =
  '<video id="heroFilm" muted autoplay loop playsinline preload="auto" aria-label="Film : le tableau Hubb dans son cadre noyer, un buffet arrive et le décor se pose"><source src="/films/accueil.mp4" type="video/mp4"></video>'

export default function HeroFilm() {
  const box = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(true)
  const userPaused = useRef(false)

  useEffect(() => {
    const v = box.current?.querySelector('video')
    if (!v) return
    const sync = () => setPlaying(!v.paused)
    v.addEventListener('play', sync)
    v.addEventListener('pause', sync)
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => {
      if (mq.matches) v.pause()
      else if (!userPaused.current) {
        v.muted = true
        v.play().catch(sync)
      }
    }
    apply()
    sync()
    mq.addEventListener('change', apply)
    return () => {
      v.removeEventListener('play', sync)
      v.removeEventListener('pause', sync)
      mq.removeEventListener('change', apply)
    }
  }, [])

  const toggle = () => {
    const v = box.current?.querySelector('video')
    if (!v) return
    if (v.paused) {
      userPaused.current = false
      v.play().catch(() => {})
    } else {
      userPaused.current = true
      v.pause()
    }
  }

  return (
    <div className="hero-film">
      <Image src="/films/accueil.webp" alt="" fill priority sizes="(max-width: 899px) 100vw, 560px" />
      <div className="vwrap" ref={box} dangerouslySetInnerHTML={{ __html: VIDEO_HTML }} />
      <button
        className="pausebtn"
        type="button"
        id="heroPause"
        aria-label={playing ? 'Mettre le film en pause' : 'Lire le film'}
        onClick={toggle}
      >
        <Icon name={playing ? 'pause' : 'play'} />
      </button>
    </div>
  )
}
