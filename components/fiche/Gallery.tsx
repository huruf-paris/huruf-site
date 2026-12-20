'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import Image from 'next/image'
import Icon from '../Icon'
import { useUI } from '../UIProvider'
import { isLegacyImage, wallZone, type FilmKey } from '@/data/products'
import { filmPoster } from '@/data/site'
import { reducedMotion } from '@/lib/motion'
import { SLIDE_QUALITY, SLIDE_SIZES } from '@/lib/preload'

export type Shot = { t: 'img'; src: string } | { t: 'film'; k: FilmKey }

interface Props {
  /** Nom du tableau ou de l'affiche */
  name: string
  /** Ce que montre la première photo, en une phrase : lu à voix haute, et par Google Images */
  first?: string
  /** « Photos du tableau », « Photos de l'affiche » */
  label: string
  /** Mention posée dans un coin, sur toutes les photos : « Vendue sans cadre » */
  note?: string
  items: Shot[]
  /** Change quand les photos changent (autre bois) : on revient à la première */
  turn?: string
  fading?: boolean
  /** Fiche d'où part le film */
  slug?: string
  /** Toute la galerie : le changement de bois la passe en fondu */
  outer?: RefObject<HTMLDivElement | null>
}

/** Les photos d'une fiche : on glisse au doigt, on touche pour agrandir ; flèches et vignettes sur ordinateur. */
export default function Gallery({ name, first, label, note, items, turn = '', fading = false, slug, outer }: Props) {
  const { openZoom, openFilm } = useUI()
  const slidesRef = useRef<HTMLDivElement>(null)
  const thumbsRef = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState({ turn, i: 0 })
  const count = items.length
  const idx = at.turn === turn ? Math.min(at.i, count - 1) : 0
  const setIdx = useCallback((i: number) => setAt({ turn, i }), [turn])

  const step = useCallback(() => {
    const sl = slidesRef.current
    if (!sl) return 1
    const c = sl.children
    return c.length > 1 ? (c[1] as HTMLElement).offsetLeft - (c[0] as HTMLElement).offsetLeft : sl.clientWidth
  }, [])

  const go = (i: number) => {
    const sl = slidesRef.current
    if (!sl) return
    const n = Math.max(0, Math.min(count - 1, i))
    setIdx(n)
    sl.scrollTo({ left: Math.min(n * step(), sl.scrollWidth - sl.clientWidth), behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    const sl = slidesRef.current
    if (!sl) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const x = sl.scrollLeft
        const mx = sl.scrollWidth - sl.clientWidth
        setIdx(x >= mx - 4 ? sl.children.length - 1 : Math.round(x / step()))
      })
    }
    sl.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      sl.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [step, setIdx])

  // Vignettes (ordinateur) : la vignette active reste visible, sans faire défiler la page
  useEffect(() => {
    const tc = thumbsRef.current
    const th = tc?.children[idx] as HTMLElement | undefined
    if (tc && th && tc.scrollWidth > tc.clientWidth) {
      tc.scrollTo({ left: th.offsetLeft - (tc.clientWidth - th.offsetWidth) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' })
    }
  }, [idx])

  // Nouvelles photos (autre bois) : on revient à la première
  useEffect(() => {
    if (slidesRef.current) slidesRef.current.scrollLeft = 0
  }, [turn])

  return (
    <div className="gal" ref={outer}>
      <div className="gal-in">
        <div
          className={`slides${fading ? ' fading' : ''}`}
          id="slides"
          ref={slidesRef}
          tabIndex={0}
          role="region"
          aria-label={label}
          onKeyDown={(e) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
            e.preventDefault()
            go(idx + (e.key === 'ArrowRight' ? 1 : -1))
          }}
        >
          {items.map((it, i) =>
            it.t === 'film' ? (
              <figure className="slide film" key={`film-${it.k}`}>
                <Image src={filmPoster(it.k)} alt={`Film du tableau ${name}`} fill sizes={SLIDE_SIZES} quality={SLIDE_QUALITY} data-film-open={it.k} onClick={() => openFilm(it.k, slug)} />
                <button className="playbig" type="button" data-film-open={it.k} onClick={() => openFilm(it.k, slug)}>
                  <Icon name="play" />
                  Regarder le film
                </button>
              </figure>
            ) : (
              <figure
                className={`slide${isLegacyImage(it.src) ? ' legacy' : ''}${wallZone(it.src) ? ' zoned' : ''}`}
                style={wallZone(it.src) as CSSProperties}
                key={`${turn}-${it.src}`}
              >
                <Image
                  src={it.src}
                  alt={i === 0 && first ? first : `${name}, photo ${i + 1} sur ${count}`}
                  fill
                  sizes={SLIDE_SIZES}
                  quality={SLIDE_QUALITY}
                  priority={i === 0}
                  fetchPriority={i === 0 ? 'high' : undefined}
                  data-zoom={i}
                  onClick={() => openZoom(it.src, `${name}, photo ${i + 1}`)}
                />
              </figure>
            )
          )}
        </div>
        {note && <span className="gnote">{note}</span>}
        {count > 1 && (
          <>
            <span className="gcount" id="gcount">
              {idx + 1} / {count}
            </span>
            <button className="gnav prev" type="button" data-gal="-1" aria-label="Photo précédente" onClick={() => go(idx - 1)}>
              <Icon name="left" />
            </button>
            <button className="gnav next" type="button" data-gal="1" aria-label="Photo suivante" onClick={() => go(idx + 1)}>
              <Icon name="right" />
            </button>
          </>
        )}
      </div>
      <div className="thumbs" id="thumbs" ref={thumbsRef}>
        {count > 1 &&
          items.map((it, i) => (
            <button
              key={it.t === 'film' ? `t-film-${it.k}` : `t-${turn}-${it.src}`}
              type="button"
              className={i === idx ? 'on' : undefined}
              data-thumb={i}
              aria-label={it.t === 'film' ? 'Film' : `Photo ${i + 1}`}
              onClick={() => go(i)}
            >
              <Image src={it.t === 'film' ? filmPoster(it.k) : it.src} alt="" fill sizes="64px" />
              {it.t === 'film' && (
                <span className="pt">
                  <Icon name="play" />
                </span>
              )}
            </button>
          ))}
      </div>
    </div>
  )
}
