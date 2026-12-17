'use client'

/**
 * Fiche produit. Sur téléphone (390 × 664), le premier écran montre sans
 * défiler : la photo, le nom, le sens, le prix avec la remise, le cadre
 * inclus, la livraison, les deux teintes de bois et « Ajouter au panier ».
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Link from 'next/link'
import Image from 'next/image'
import Icon from '@/components/Icon'
import Reviews from '@/components/Reviews'
import Faq from '@/components/Faq'
import ProductCard from '@/components/ProductCard'
import { useUI } from '@/components/UIProvider'
import { useCart } from '@/context/CartContext'
import {
  DEFAULT_FORMAT,
  FORMATS,
  galleryOf,
  isLegacyImage,
  priceOf,
  showsWood,
  type FilmKey,
  type Product,
  type Wood,
} from '@/data/products'
import { WOODS, WOOD_KEYS, filmPoster } from '@/data/site'
import { trackAddToCart, trackViewItem } from '@/lib/analytics'
import { eur } from '@/lib/format'
import { MOTION, canViewTransition, reducedMotion } from '@/lib/motion'
import { SLIDE_SIZES, preloadImage } from '@/lib/preload'

type Item = { t: 'img'; src: string } | { t: 'film'; k: FilmKey }

function itemsFor(p: Product, w: Wood): Item[] {
  const list: Item[] = galleryOf(p, w).map((src) => ({ t: 'img', src }))
  if (p.film) list.splice(Math.min(2, list.length), 0, { t: 'film', k: p.film })
  return list
}

export default function ProductPageClient({ product: p, related }: { product: Product; related: Product[] }) {
  const { addItem } = useCart()
  const { fly, toast, openZoom, openFilm } = useUI()
  const price = priceOf(p)
  const lot = p.isBundle && p.bundleSize ? p.bundleSize : 0

  const [wood, setWood] = useState<Wood>('noyer')
  const [galleryWood, setGalleryWood] = useState<Wood>('noyer')
  const [fading, setFading] = useState(false)
  const [qty, setQty] = useState(1)
  const [idx, setIdx] = useState(0)
  const [added, setAdded] = useState(false)
  const [sticky, setSticky] = useState(false)

  const slidesRef = useRef<HTMLDivElement>(null)
  const thumbsRef = useRef<HTMLDivElement>(null)
  const buyRef = useRef<HTMLDivElement>(null)
  const galRef = useRef<HTMLDivElement>(null)
  const woodTurn = useRef(0)
  const swapTimer = useRef<ReturnType<typeof setTimeout>>()
  const items = itemsFor(p, galleryWood)
  const count = items.length

  // Fiche vue (Google Analytics, seulement avec accord)
  useEffect(() => {
    trackViewItem({ productId: p.id, productName: p.nameFr, format: FORMATS[DEFAULT_FORMAT], price })
  }, [p.id, p.nameFr, price])

  /* ── Galerie : glisser, compteur, flèches, vignettes ── */
  const step = useCallback(() => {
    const sl = slidesRef.current
    if (!sl) return 1
    const c = sl.children
    return c.length > 1 ? (c[1] as HTMLElement).offsetLeft - (c[0] as HTMLElement).offsetLeft : sl.clientWidth
  }, [])

  const maxX = () => {
    const sl = slidesRef.current
    return sl ? sl.scrollWidth - sl.clientWidth : 0
  }

  const go = (i: number) => {
    const sl = slidesRef.current
    if (!sl) return
    const n = Math.max(0, Math.min(count - 1, i))
    setIdx(n)
    sl.scrollTo({ left: Math.min(n * step(), maxX()), behavior: reducedMotion() ? 'auto' : 'smooth' })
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
        const n = x >= mx - 4 ? sl.children.length - 1 : Math.round(x / step())
        setIdx(n)
      })
    }
    sl.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      sl.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [step])

  // Vignettes (ordinateur) : la vignette active reste visible, sans faire défiler la page
  useEffect(() => {
    const tc = thumbsRef.current
    const th = tc?.children[idx] as HTMLElement | undefined
    if (tc && th && tc.scrollWidth > tc.clientWidth) {
      tc.scrollTo({ left: th.offsetLeft - (tc.clientWidth - th.offsetWidth) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' })
    }
  }, [idx])

  // Nouvelle galerie (autre bois) : on revient à la première photo
  useEffect(() => {
    const sl = slidesRef.current
    if (sl) sl.scrollLeft = 0
    setIdx(0)
  }, [galleryWood])

  useEffect(() => () => clearTimeout(swapTimer.current), [])

  /* ── Choix du bois : les photos suivent quand le studio a ce cadre ── */
  const pickWood = (nw: Wood) => {
    if (nw === wood) return
    setWood(nw)
    const turn = ++woodTurn.current
    if (!p.gallery || reducedMotion()) {
      setGalleryWood(nw)
      return
    }
    // Fondu enchaîné : les rendus noyer et bois naturel ont le même cadrage, seul le cadre change.
    // On attend la 1re photo du nouveau bois (350 ms au plus), puis la galerie seule passe en fondu.
    if (canViewTransition()) {
      const first = galleryOf(p, nw)[0]
      const swap = () => {
        flushSync(() => {
          setGalleryWood(nw)
          setIdx(0)
        })
        if (slidesRef.current) slidesRef.current.scrollLeft = 0
      }
      const run = () => {
        if (turn !== woodTurn.current) return
        const g = galRef.current
        if (!g || !g.isConnected) return swap()
        g.style.setProperty('view-transition-name', 'gal')
        const clear = () => g.style.removeProperty('view-transition-name')
        try {
          const t = document.startViewTransition(swap)
          t.ready.catch(() => undefined)
          t.updateCallbackDone.catch(() => undefined)
          t.finished.then(clear, clear)
        } catch {
          clear()
          swap()
        }
      }
      if (first) preloadImage(first, SLIDE_SIZES, MOTION.imageWait).then(run)
      else run()
      return
    }
    setFading(true)
    clearTimeout(swapTimer.current)
    swapTimer.current = setTimeout(() => {
      setGalleryWood(nw)
      setFading(false)
    }, MOTION.gallerySwap)
  }

  /* ── Ajout au panier ── */
  const currentImg = () => {
    const f = slidesRef.current?.children[idx]
    return (f?.querySelector('img') as HTMLImageElement | null) ?? null
  }

  const add = () => {
    if (p.outOfStock) return
    const frameColor = WOODS[wood].label
    addItem({ product: p, format: DEFAULT_FORMAT, isLot: false, quantity: qty, unitPrice: price, frameColor })
    trackAddToCart({
      productId: p.id,
      productName: p.nameFr,
      format: FORMATS[DEFAULT_FORMAT],
      price,
      quantity: qty,
      frameColor,
    })
    fly(currentImg())
    toast(`${p.name} ajouté · cadre ${frameColor.toLowerCase()}`)
    setAdded(true)
    setTimeout(() => setAdded(false), MOTION.addedReset)
  }

  /* ── Barre d'achat en bas : seulement quand le bouton principal est passé, vers le haut ── */
  useEffect(() => {
    const el = buyRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (es) => setSticky(!es[0].isIntersecting && es[0].boundingClientRect.top < 70),
      { rootMargin: '-64px 0px 0px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const mid = p.name.length > 14
  const tall = p.name.length > 30
  // « Prêt à accrocher » une seule fois sur la page : dans la ligne du premier écran pour un tableau
  // seul ; pour un lot, cette ligne passerait sur deux lignes, il va donc dans la liste ci-dessous.
  const points = [
    lot ? `${lot} tableaux 30 × 40 cm, cadres inclus` : '30 × 40 cm, cadre inclus',
    lot ? 'Cadres en bois, teinte noyer ou naturelle, prêts à accrocher' : 'Cadre en bois, teinte noyer ou naturelle',
    'Impression haute définition chez un imprimeur professionnel',
  ]

  return (
    <div className="view">
      <div className="wrap">
        <Link className="back" href="/boutique">
          <Icon name="left" />
          Tous les tableaux
        </Link>
        <div className={`pp${tall ? ' tall' : ''}`} data-slug={p.slug}>
          <div className="gal" ref={galRef}>
            <div className="gal-in">
              <div
                className={`slides${fading ? ' fading' : ''}`}
                id="slides"
                ref={slidesRef}
                tabIndex={0}
                aria-label="Photos du tableau"
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault()
                    go(idx + 1)
                  }
                  if (e.key === 'ArrowLeft') {
                    e.preventDefault()
                    go(idx - 1)
                  }
                }}
              >
                {items.map((it, i) =>
                  it.t === 'film' ? (
                    <figure className="slide film" key={`film-${it.k}`}>
                      <Image
                        src={filmPoster(it.k)}
                        alt={`Film du tableau ${p.name}`}
                        fill
                        sizes={SLIDE_SIZES}
                        data-film-open={it.k}
                        onClick={() => openFilm(it.k, p.slug)}
                      />
                      <button className="playbig" type="button" data-film-open={it.k} onClick={() => openFilm(it.k, p.slug)}>
                        <Icon name="play" />
                        Regarder le film
                      </button>
                    </figure>
                  ) : (
                    <figure className={`slide${isLegacyImage(it.src) ? ' legacy' : ''}`} key={`${galleryWood}-${it.src}`}>
                      <Image
                        src={it.src}
                        alt={`${p.name}, photo ${i + 1} sur ${count}`}
                        fill
                        sizes={SLIDE_SIZES}
                        priority={i === 0}
                        data-zoom={i}
                        onClick={() => openZoom(it.src, `${p.name}, photo ${i + 1}`)}
                      />
                    </figure>
                  )
                )}
              </div>
              <span className="gcount" id="gcount">
                {Math.min(idx, count - 1) + 1} / {count}
              </span>
              <button className="gnav prev" type="button" data-gal="-1" aria-label="Photo précédente" onClick={() => go(idx - 1)}>
                <Icon name="left" />
              </button>
              <button className="gnav next" type="button" data-gal="1" aria-label="Photo suivante" onClick={() => go(idx + 1)}>
                <Icon name="right" />
              </button>
            </div>
            <div className="thumbs" id="thumbs" ref={thumbsRef}>
              {items.map((it, i) => (
                <button
                  key={it.t === 'film' ? `t-film-${it.k}` : `t-${galleryWood}-${it.src}`}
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

          <div className="info">
            <div className="ttl">
              <h1 className={mid ? 'mid' : undefined}>{p.name}</h1>
              {!p.isBundle && (
                <span className="ar" lang="ar">
                  {p.nameAr}
                </span>
              )}
            </div>
            <p className="cap">{p.subtitle}</p>
            <div className="prow">
              <p className="pprice">{eur(price)}</p>
              {p.outOfStock ? <span className="soldout">Épuisé</span> : <span className="deal">−10 % dès 2 articles</span>}
            </div>
            <ul className="facts">
              <li>
                <Icon name="cadre" />
                {lot ? `${lot} tableaux 30 × 40 cm · cadres en bois inclus` : '30 × 40 cm · cadre en bois inclus, prêt à accrocher'}
              </li>
              <li>
                <Icon name="truck" />
                Livraison offerte · expédié sous 3 à 5 jours ouvrés
              </li>
            </ul>

            {p.outOfStock ? (
              <div className="note-box" id="buyMain" ref={buyRef}>
                <p>{lot ? 'Ce lot est épuisé pour le moment.' : 'Ce tableau est épuisé pour le moment.'}</p>
                <p style={{ marginTop: 8 }}>
                  <Link className="lnk" href="/boutique/lots">
                    Voir les autres lots
                  </Link>
                </p>
              </div>
            ) : (
              <>
                <div className="opt">
                  <p className="opt-l">
                    Cadre : <b id="woodName">{WOODS[wood].label}</b>
                  </p>
                  <div className="woodsel" role="group" aria-label="Teinte du cadre">
                    {WOOD_KEYS.map((k) => (
                      <button key={k} type="button" data-wood={k} aria-pressed={k === wood} onClick={() => pickWood(k)}>
                        <span className="disc" style={{ backgroundImage: `url(${WOODS[k].swatch})` }} />
                        <span>{WOODS[k].label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="buy" id="buyMain" ref={buyRef}>
                  <div className="qty">
                    <button type="button" data-q="-1" aria-label="Retirer un" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                      <Icon name="minus" />
                    </button>
                    <output id="qtyOut" aria-live="polite">
                      {qty}
                    </output>
                    <button type="button" data-q="1" aria-label="Ajouter un" onClick={() => setQty((q) => Math.min(10, q + 1))}>
                      <Icon name="plus" />
                    </button>
                  </div>
                  <button className={`btn${added ? ' done' : ''}`} type="button" data-buy onClick={add}>
                    {added ? (
                      <>
                        <Icon name="check" />
                        Ajouté
                      </>
                    ) : (
                      'Ajouter au panier'
                    )}
                  </button>
                </div>
                <div id="fnote">
                  {!showsWood(p, wood) && (
                    <p className="fnote">
                      <span className="disc" style={{ backgroundImage: `url(${WOODS[wood].swatch})` }} />
                      <span>
                        Les photos montrent {lot ? 'ce lot' : 'ce tableau'} dans un autre cadre. Le vôtre sera livré en{' '}
                        <b>{WOODS[wood].label.toLowerCase()}</b>.
                      </span>
                    </p>
                  )}
                </div>
              </>
            )}

            <p className="after">
              <span>
                <Icon name="back" />
                Retour sous 14 jours
              </span>
              <span>
                <Icon name="lock" />
                Paiement sécurisé
              </span>
            </p>
            <div className="desc">
              <p>{p.description}</p>
              {p.calligraphyDescription && <p className="c">{p.calligraphyDescription}</p>}
            </div>
            <ul className="points">
              {points.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="acc">
              <Faq
                items={[
                  ['Livraison', 'Expédition sous 3 à 5 jours ouvrés. Livraison offerte, avec un numéro de suivi envoyé par email.'],
                  [
                    'Retours',
                    'Vous avez 14 jours après réception pour nous retourner le tableau, dans son emballage d’origine et en parfait état.',
                  ],
                ]}
              />
            </div>
          </div>
        </div>

        <section className="sec">
          <div className="sec-head">
            <h2>Avis clients</h2>
          </div>
          <Reviews count={3} />
        </section>
        <section className="sec pp-end" style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <h2>Complétez votre mur</h2>
          </div>
          <p className="sub" style={{ margin: '-6px 0 16px' }}>
            −10 % dès 2 articles dans le panier.
          </p>
          <div className="hscroll">
            {related.map((x) => (
              <ProductCard key={x.id} product={x} />
            ))}
          </div>
        </section>
      </div>

      {!p.outOfStock && (
        <div className={`sticky-buy${sticky ? ' on' : ''}`} id="stickyBuy" aria-hidden={!sticky}>
          <div className="t">
            <b>{p.name}</b>
            <small>
              {eur(price)} · cadre {WOODS[wood].label.toLowerCase()}
            </small>
          </div>
          <button className="btn" type="button" data-sbuy tabIndex={sticky ? 0 : -1} onClick={add}>
            Ajouter au panier
          </button>
        </div>
      )}
    </div>
  )
}
