'use client'

/**
 * Tout ce qui s'ouvre par-dessus la page : menu, panier, film en grand,
 * photo agrandie, message « ajouté », et l'image qui vole jusqu'au panier.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { getImageProps } from 'next/image'
import { usePathname } from 'next/navigation'
import Icon from './Icon'
import MenuDrawer from './MenuDrawer'
import CartDrawer from './CartDrawer'
import type { FilmKey } from '@/data/products'
import { FILMS, filmPoster, filmSrc } from '@/data/site'
import { MOTION, reducedMotion } from '@/lib/motion'

type Panel = 'menu' | 'cart' | null

interface UIValue {
  panel: Panel
  openMenu: () => void
  openCart: () => void
  closeAll: () => void
  openFilm: (k: FilmKey, slug?: string) => void
  openZoom: (src: string, alt?: string) => void
  toast: (text: string) => void
  fly: (from?: HTMLImageElement | null) => void
  /** Change à chaque ajout : fait rebondir le compteur du panier */
  bump: number
}

const UIContext = createContext<UIValue | null>(null)

export function useUI() {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('useUI must be used within UIProvider')
  return ctx
}

export default function UIProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [panel, setPanel] = useState<Panel>(null)
  const [film, setFilm] = useState<{ k: FilmKey; slug?: string } | null>(null)
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null)
  const [toastState, setToastState] = useState<{ text: string; on: boolean; top: number }>({ text: '', on: false, top: 72 })
  const [bump, setBump] = useState(0)
  const opener = useRef<HTMLElement | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const anyOpen = panel !== null || film !== null || zoom !== null

  const remember = () => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
  }

  const closeAll = useCallback(() => {
    setPanel(null)
    setFilm(null)
    setZoom(null)
  }, [])

  const openMenu = useCallback(() => {
    remember()
    setFilm(null)
    setZoom(null)
    setToastState((t) => ({ ...t, on: false }))
    setPanel('menu')
  }, [])

  const openCart = useCallback(() => {
    remember()
    setFilm(null)
    setZoom(null)
    // le message « ajouté » s'efface quand le panier s'ouvre
    setToastState((t) => ({ ...t, on: false }))
    setPanel('cart')
  }, [])

  const openFilm = useCallback((k: FilmKey, slug?: string) => {
    remember()
    setPanel(null)
    setZoom(null)
    setFilm({ k, slug: slug ?? FILMS[k].slug })
  }, [])

  const openZoom = useCallback((src: string, alt = '') => {
    remember()
    setPanel(null)
    setFilm(null)
    setZoom({ src, alt })
  }, [])

  const toast = useCallback((text: string) => {
    // Sous l'en-tête, ou sous le bandeau cookies s'il est en haut de l'écran (téléphone)
    const header = document.getElementById('top')?.getBoundingClientRect().bottom ?? 62
    const banner = document.getElementById('consent')?.getBoundingClientRect()
    const below = banner && banner.top < 40 ? Math.max(header, banner.bottom) : header
    const top = Math.max(8, Math.round(below + 10))
    setToastState({ text, on: true, top })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToastState((t) => ({ ...t, on: false })), MOTION.toast)
  }, [])

  const fly = useCallback((el?: HTMLImageElement | null) => {
    const doBump = () => setBump((b) => b + 1)
    const target = document.getElementById('cartBtn')
    if (!el || !target || reducedMotion() || typeof el.animate !== 'function') return doBump()
    const a = el.getBoundingClientRect()
    const b = target.getBoundingClientRect()
    if (!a.width || a.bottom < 0 || a.top > window.innerHeight) return doBump()
    const k = document.createElement('img')
    k.src = el.currentSrc || el.src
    k.className = 'fly'
    k.alt = ''
    const sz = Math.min(a.width, 120)
    const x0 = a.left + a.width / 2 - sz / 2
    const y0 = a.top + a.height / 2 - sz * 0.625
    Object.assign(k.style, { left: `${x0}px`, top: `${y0}px`, width: `${sz}px`, height: `${sz * 1.25}px` })
    document.body.appendChild(k)
    const dx = b.left + b.width / 2 - (x0 + sz / 2)
    const dy = b.top + b.height / 2 - (y0 + sz * 0.625)
    const done = () => {
      k.remove()
      doBump()
    }
    k.animate(
      [
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) scale(.12)`, opacity: 0.4 },
      ],
      { duration: MOTION.fly, easing: MOTION.flyEasing }
    ).finished.then(done, done)
  }, [])

  // Changement de page : tout se referme
  useEffect(() => {
    closeAll()
  }, [pathname, closeAll])

  // Échap ferme ; la page derrière ne défile plus ; le focus revient au bouton d'origine
  useEffect(() => {
    if (!anyOpen) {
      document.body.style.overflow = ''
      const o = opener.current
      if (o && document.contains(o)) o.focus({ preventScroll: true })
      opener.current = null
      return
    }
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll()
    }
    document.addEventListener('keydown', onKey)
    const t = setTimeout(() => {
      const sel = panel === 'menu' ? '#menu' : panel === 'cart' ? '#cart' : film ? '#player' : '#lb'
      document.querySelector<HTMLElement>(`${sel} [data-close]`)?.focus({ preventScroll: true })
    }, 60)
    return () => {
      document.removeEventListener('keydown', onKey)
      clearTimeout(t)
    }
  }, [anyOpen, panel, film, closeAll])

  const value = useMemo<UIValue>(
    () => ({ panel, openMenu, openCart, closeAll, openFilm, openZoom, toast, fly, bump }),
    [panel, openMenu, openCart, closeAll, openFilm, openZoom, toast, fly, bump]
  )

  return (
    <UIContext.Provider value={value}>
      {children}
      <div className={`scrim${panel ? ' on' : ''}`} id="scrim" onClick={closeAll} aria-hidden="true" />
      <MenuDrawer open={panel === 'menu'} onClose={closeAll} />
      <CartDrawer open={panel === 'cart'} onClose={closeAll} />
      {film && <FilmPlayer film={film} pathname={pathname} onClose={closeAll} />}
      {zoom && <Zoom src={zoom.src} alt={zoom.alt} onClose={closeAll} />}
      <div
        className={`toast${toastState.on ? ' on' : ''}`}
        id="toast"
        role="status"
        aria-live="polite"
        style={{ top: toastState.top }}
      >
        {toastState.text && (
          <>
            <Icon name="check" />
            {toastState.text}
          </>
        )}
      </div>
    </UIContext.Provider>
  )
}

/* ── Film en grand ── */
function FilmPlayer({
  film,
  pathname,
  onClose,
}: {
  film: { k: FilmKey; slug?: string }
  pathname: string
  onClose: () => void
}) {
  const v = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const el = v.current
    if (!el) return
    el.muted = true
    el.play().catch(() => {})
  }, [film.k])
  const toggle = () => {
    const el = v.current
    if (!el) return
    if (el.paused) el.play().catch(() => {})
    else el.pause()
  }
  const showGo = film.slug && pathname !== `/boutique/${film.slug}`
  return (
    <div className="player on" id="player" role="dialog" aria-modal="true" aria-label={`Film : ${FILMS[film.k].title}`}>
      <video ref={v} id="pv" playsInline muted loop autoPlay poster={filmPoster(film.k)} src={filmSrc(film.k)} onClick={toggle} />
      <button className="icon-btn pclose" type="button" data-close aria-label="Fermer le film" onClick={onClose}>
        <Icon name="close" />
      </button>
      {showGo && (
        <Link className="btn pgo" id="pgo" href={`/boutique/${film.slug}`} onClick={onClose}>
          Voir le tableau
        </Link>
      )}
    </div>
  )
}

/* ── Photo agrandie : touchez deux fois pour zoomer ── */
function Zoom({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const [z, setZ] = useState(false)
  const lastTap = useRef(0)
  const sc = useRef<HTMLDivElement>(null)
  // Affiché seulement après un clic : jamais dessiné par le serveur
  const geste = window.matchMedia('(pointer: fine)').matches ? 'Cliquez' : 'Touchez'
  // La plus grande taille. Sur un téléphone récent c'est déjà celle de la galerie : le zoom s'ouvre sans rien télécharger
  const { props } = getImageProps({ src, alt, fill: true, sizes: '(max-width: 899px) 230vw, 1600px' })
  const { style: _style, fill: _fill, ...imgProps } = props as typeof props & { fill?: unknown }
  void _style
  void _fill

  const onClick = (e: React.MouseEvent<HTMLImageElement>) => {
    const now = Date.now()
    const dbl = now - lastTap.current < MOTION.doubleTap
    lastTap.current = now
    if (!dbl && e.detail < 2) return
    const im = e.currentTarget
    const r = im.getBoundingClientRect()
    const fx = (e.clientX - r.left) / r.width
    const fy = (e.clientY - r.top) / r.height
    setZ((was) => !was)
    requestAnimationFrame(() => {
      const box = sc.current
      if (!box) return
      box.scrollLeft = fx * im.offsetWidth - box.clientWidth / 2
      box.scrollTop = fy * im.offsetHeight - box.clientHeight / 2
    })
  }

  return (
    <div className={`lb on${z ? ' z' : ''}`} id="lb" role="dialog" aria-modal="true" aria-label="Photo agrandie">
      <div className="lb-sc" id="lbsc" ref={sc}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img {...imgProps} id="lbimg" onClick={onClick} />
      </div>
      <button className="icon-btn lbclose" type="button" data-close aria-label="Fermer la photo" onClick={onClose}>
        <Icon name="close" />
      </button>
      <p className="lb-hint">{geste} deux fois pour zoomer</p>
    </div>
  )
}
