'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { galleryOf, getProductBySlug } from '@/data/products'
import { shownCardImage } from '@/lib/cardImage'
import { MOTION, canViewTransition } from '@/lib/motion'
import { SLIDE_SIZES, preloadImage } from '@/lib/preload'

/*
  Passages entre les pages (View Transitions dans le même document).
  - On touche une carte, ou l'image des lots : sa photo grandit jusqu'à la grande photo de la fiche.
  - Retour : la photo affichée dans la galerie reprend la place de la carte, si la carte est à l'écran.
  - Les autres liens internes : la page fait un fondu (classe vt-page sur <html>).
  Sans View Transitions, ou avec « réduire les animations », rien n'est intercepté : Next navigue comme avant.

  Next 14 ne fournit rien pour ça. À l'aller, on lance la transition puis router.push.
  Au retour, notre écouteur popstate passe avant celui de Next (il est inscrit avant lui) :
  il lance la transition, puis rejoue l'événement pour Next une fois l'ancienne page capturée.
  Dans les deux cas, on attend que la nouvelle page soit affichée (effet ci-dessous), sans
  jamais dépasser MOTION.pageWait.

  Hauteur au retour : la page qu'on quitte par une transition passe en défilement « manuel »,
  sinon le navigateur la ferait défiler avant la capture (vu dans Chrome). La hauteur est
  notée en continu et remise par nous dès que la page revient ; elle repasse ensuite en « auto ».
*/

type Pending = { kind: 'push' | 'back'; slug: string | null; resolve: () => void }

type State = {
  pending: Pending | null
  busy: boolean
  busySince: number
  shown: string
  key: string
  ys: Map<string, number>
  restoreY: number | null
  named: HTMLElement[]
  replaying: boolean
}

const keyOf = () => location.pathname + location.search

const productSlug = (path: string) => {
  const m = /^\/boutique\/([^/]+)\/?$/.exec(path)
  return m && m[1] !== 'lots' ? m[1] : null
}

const inView = (el: Element) => {
  const b = el.getBoundingClientRect()
  return b.width > 0 && b.bottom > 0 && b.top < innerHeight
}

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

/** Photo de la galerie affichée en ce moment sur la fiche */
function shownSlide(): HTMLImageElement | null {
  const sl = document.getElementById('slides')
  if (!sl || !sl.children.length) return null
  const kids = Array.from(sl.children) as HTMLElement[]
  const x0 = kids[0].offsetLeft
  let best = kids[0]
  for (const f of kids) {
    if (Math.abs(f.offsetLeft - x0 - sl.scrollLeft) < Math.abs(best.offsetLeft - x0 - sl.scrollLeft)) best = f
  }
  return best.querySelector('img')
}

/** Photo visible de la carte (ou de l'image des lots) du produit, si elle est à l'écran */
function cardImage(slug: string): HTMLImageElement | null {
  const sel = `.card a.ph[href="/boutique/${slug}"], a.lots-img[href="/boutique/${slug}"]`
  for (const a of Array.from(document.querySelectorAll(sel))) {
    const img = shownCardImage(a)
    if (img && inView(img)) return img
  }
  return null
}

/** Une transition est en cours (sécurité : jamais plus de 5 s, pour ne jamais bloquer les liens) */
const isBusy = (s: State) => s.busy && Date.now() - s.busySince < 5000

/* Un seul élément à la fois porte le nom « pic » : on l'enlève dès que possible. */
function nameIt(s: State, el: HTMLElement | null) {
  if (!el) return
  el.style.setProperty('view-transition-name', 'pic')
  s.named.push(el)
}

function unname(s: State) {
  s.named.forEach((el) => el.style.removeProperty('view-transition-name'))
  s.named = []
}

export default function PageTransitions() {
  const router = useRouter()
  const pathname = usePathname()
  const s = useRef<State>({
    pending: null,
    busy: false,
    busySince: 0,
    shown: pathname,
    key: '',
    ys: new Map(),
    restoreY: null,
    named: [],
    replaying: false,
  }).current

  // La nouvelle page est affichée : hauteur retrouvée, photo nommée, la transition peut se jouer
  useLayoutEffect(() => {
    s.key = keyOf()
    if (s.shown === pathname) return
    s.shown = pathname
    if (s.restoreY !== null) {
      window.scrollTo({ top: s.restoreY, left: 0, behavior: 'instant' })
      s.restoreY = null
    }
    if (history.scrollRestoration !== 'auto') history.scrollRestoration = 'auto'
    const pd = s.pending
    if (!pd) return
    let img: HTMLImageElement | null = null
    if (pd.kind === 'push' && pd.slug && productSlug(pathname) === pd.slug) {
      img = document.querySelector<HTMLImageElement>('#slides .slide img')
    } else if (pd.kind === 'back' && pd.slug) {
      img = cardImage(pd.slug)
    }
    nameIt(s, img)
    if (img && !img.complete) {
      img.loading = 'eager'
      Promise.race([img.decode().catch(() => undefined), wait(250)]).then(pd.resolve)
    } else {
      pd.resolve()
    }
  }, [pathname, s])

  useEffect(() => {
    const html = document.documentElement

    const start = (kind: Pending['kind'], slug: string | null, oldImg: HTMLElement | null, change: () => void) => {
      s.busy = true
      s.busySince = Date.now()
      unname(s)
      html.classList.add('vt-page')
      const withPic = Boolean(slug && oldImg)
      if (withPic) nameIt(s, oldImg)
      let resolve: () => void = () => undefined
      const shown = new Promise<void>((r) => {
        resolve = r
      })
      s.pending = { kind, slug: withPic ? slug : null, resolve }
      const end = () => {
        unname(s)
        html.classList.remove('vt-page')
        s.pending = null
        s.busy = false
      }
      try {
        const t = document.startViewTransition(() => {
          unname(s)
          try {
            change()
          } catch {
            resolve()
          }
          return Promise.race([shown, wait(MOTION.pageWait)])
        })
        t.ready.catch(() => undefined)
        t.updateCallbackDone.catch(() => undefined)
        t.finished.then(end, end)
      } catch {
        end()
        change()
      }
    }

    // Aller : liens internes (la photo de la carte devient la photo de la fiche)
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin) return
      s.ys.set(keyOf(), Math.round(window.scrollY)) // hauteur de la page qu'on quitte, pour le retour
      const same = url.pathname + url.search === keyOf()
      if (same || url.hash || url.pathname.startsWith('/api/') || /\.[a-z0-9]+$/i.test(url.pathname)) return
      if (!canViewTransition()) return
      e.preventDefault()
      if (isBusy(s)) return // second appui pendant un passage : ignoré
      const href = url.pathname + url.search
      const slug = productSlug(url.pathname)
      const card = a.closest('.card')
      // La photo visible grandit : la 2e photo si elle est affichée au survol, sinon la première
      const tapped = slug
        ? (card ? shownCardImage(card.querySelector('.ph')) : a.matches('.lots-img') ? a.querySelector('img') : null)
        : null
      s.busy = true
      s.busySince = Date.now()
      history.scrollRestoration = 'manual' // pour cette page seulement (voir plus haut)
      const go = () => start('push', slug, tapped, () => router.push(href))
      // La grande photo de la fiche (bois noyer) doit être prête avant de partir
      const p = tapped && slug ? getProductBySlug(slug) : undefined
      const first = p ? galleryOf(p, 'noyer')[0] : undefined
      if (first) preloadImage(first, SLIDE_SIZES, MOTION.imageWait).then(go)
      else go()
    }

    // Retour (ou avancer) dans l'historique
    const onPop = (e: PopStateEvent) => {
      if (s.replaying) return
      const dest = keyOf()
      if (s.key === dest) return // page déjà affichée (Next est passé avant) ou simple ancre
      s.ys.set(s.key, Math.round(window.scrollY))
      const y = s.ys.get(dest)
      if (y !== undefined) s.restoreY = y // remise par l'effet ci-dessus, avec ou sans transition
      const state = e.state as { __NA?: boolean } | null
      const uaDone = (e as PopStateEvent & { hasUAVisualTransition?: boolean }).hasUAVisualTransition
      if (isBusy(s) || uaDone || !canViewTransition() || !state?.__NA || y === undefined) return
      e.stopImmediatePropagation()
      const slug = productSlug(s.shown)
      start('back', slug, slug ? shownSlide() : null, () => {
        s.replaying = true
        try {
          window.dispatchEvent(new PopStateEvent('popstate', { state: e.state }))
        } finally {
          s.replaying = false
        }
      })
    }

    // Hauteur de la page affichée, notée en continu (sert au retour)
    const onScroll = () => {
      if (s.key) s.ys.set(s.key, Math.round(window.scrollY))
    }

    document.addEventListener('click', onClick, true)
    window.addEventListener('popstate', onPop)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('scroll', onScroll)
    }
  }, [router, s])

  return null
}
