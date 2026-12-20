'use client'

/**
 * Fiche produit. Sur téléphone (390 × 664), le premier écran montre sans défiler : la photo, le nom,
 * le sens, le prix réduit et le prix barré, le cadre inclus, la livraison, un, deux ou trois tableaux,
 * les deux teintes de bois et le bouton. La photo prend la place qui reste.
 * Dessous : pourquoi maintenant, les garanties, un avis, les questions ; puis le problème et la réponse,
 * la vraie taille, la comparaison.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Link from 'next/link'
import Icon from '@/components/Icon'
import Reviews from '@/components/Reviews'
import Faq from '@/components/Faq'
import Price, { Cut } from '@/components/Price'
import ProductCard from '@/components/ProductCard'
import WoodPicker from '@/components/WoodPicker'
import OfferLine from '@/components/OfferLine'
import Scene from '@/components/fiche/Scene'
import Why from '@/components/fiche/Why'
import Chooser from '@/components/fiche/Chooser'
import BuyButton from '@/components/fiche/BuyButton'
import Gallery, { type Shot } from '@/components/fiche/Gallery'
import Deadline from '@/components/fiche/Deadline'
import Details from '@/components/fiche/Details'
import Tiles from '@/components/fiche/Tiles'
import { optionsOf } from '@/components/fiche/options'
import { useStickyBuy } from '@/components/fiche/useStickyBuy'
import { inWood } from '@/components/useAdd'
import { useNow } from '@/components/NowProvider'
import { DEFAULT_FORMAT, FORMATS, galleryOf, priceOf, showsWood, type Product, type Wood } from '@/data/products'
import { REVIEWS, SHIP_ZONE, WOODS } from '@/data/site'
import { trackViewItem } from '@/lib/analytics'
import { offerAt } from '@/lib/aov'
import { dayText, shipDays } from '@/lib/dates'
import { MOTION, canViewTransition, reducedMotion } from '@/lib/motion'
import { SLIDE_QUALITY, SLIDE_SIZES, preloadImage } from '@/lib/preload'

function itemsFor(p: Product, w: Wood): Shot[] {
  const list: Shot[] = galleryOf(p, w).map((src) => ({ t: 'img', src }))
  if (p.film) list.splice(Math.min(2, list.length), 0, { t: 'film', k: p.film })
  return list
}

export default function ProductPageClient({ product: p, related }: { product: Product; related: Product[] }) {
  const { now } = useNow()
  const price = priceOf(p, now)
  const offer = offerAt(now)
  const options = useMemo(() => optionsOf(p, now), [p, now])
  // « Un » d'abord : on ne coche jamais d'avance un choix plus cher que le tableau que l'on est venu voir
  const [sel, setSel] = useState(0)
  const o = options[Math.min(sel, options.length - 1)]
  const many = o.pieces > 1
  // Un vrai avis près du bouton : celui du cadeau à une mère pour les mots que l'on offre, sinon celui de Google
  const quote = REVIEWS.find((r) => (p.moments?.includes('meres') ? /ma mère/.test(r.q) : r.src === 'Google'))

  const [wood, setWood] = useState<Wood>('noyer')
  const [galleryWood, setGalleryWood] = useState<Wood>('noyer')
  const [fading, setFading] = useState(false)

  const buyRef = useRef<HTMLDivElement>(null)
  const galRef = useRef<HTMLDivElement>(null)
  const woodTurn = useRef(0)
  const swapTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const sticky = useStickyBuy(buyRef, 'chooseBuy')

  // Fiche vue (Google Analytics, seulement avec accord)
  useEffect(() => {
    trackViewItem({ productId: p.id, productName: p.nameFr, format: FORMATS[DEFAULT_FORMAT], price })
  }, [p.id, p.nameFr, price])

  useEffect(() => () => clearTimeout(swapTimer.current), [])

  /* ── Choix du bois : les photos suivent, si le tableau en a dans ce bois ── */
  const pickWood = (nw: Wood) => {
    if (nw === wood) return
    setWood(nw)
    const turn = ++woodTurn.current
    if (!p.gallery || reducedMotion()) {
      setGalleryWood(nw)
      return
    }
    // Fondu enchaîné d'un bois à l'autre.
    // On attend la 1re photo du nouveau bois (350 ms au plus), puis la galerie seule passe en fondu.
    if (canViewTransition()) {
      const first = galleryOf(p, nw)[0]
      const swap = () => flushSync(() => setGalleryWood(nw))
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
      if (first) preloadImage(first, SLIDE_SIZES, MOTION.imageWait, SLIDE_QUALITY).then(run)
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

  const mid = p.name.length > 14
  const tall = p.name.length > 30
  return (
    <div className="view">
      <div className="wrap">
        <Link className="back" href="/boutique">
          <Icon name="left" />
          Tous les tableaux
        </Link>
        <div className={`pp${tall ? ' tall' : ''}`} data-slug={p.slug}>
          <Gallery
            name={p.name}
            first={`${p.name}, ${p.subtitle}\u00a0: calligraphie arabe encadrée, au mur`}
            label="Photos du tableau"
            items={itemsFor(p, galleryWood)}
            turn={galleryWood}
            fading={fading}
            slug={p.slug}
            outer={galRef}
          />

          <div className="info">
            <div className="ttl">
              <h1 className={mid ? 'mid' : undefined}>{p.name}</h1>
              {!p.isBundle && (
                <span className="ar" lang="ar">
                  {p.nameAr}
                </span>
              )}
            </div>
            {p.hook ? <p className="hook">{p.hook}</p> : <p className="cap">{p.subtitle}</p>}
            {p.outOfStock ? (
              <>
                <div className="prow">
                  <Price now={price} was={price} />
                  <span className="soldout">Épuisé</span>
                </div>
                <div className="note-box" id="buyMain" ref={buyRef}>
                  <p>{p.isBundle ? 'Ce lot est épuisé pour le moment.' : 'Ce tableau est épuisé pour le moment.'}</p>
                  <p style={{ marginTop: 8 }}>
                    <Link className="lnk" href="/boutique/lots">
                      Voir les autres lots
                    </Link>
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="prow" id="price" aria-live="polite">
                  <Price now={o.total} was={o.was} />
                  <Cut now={o.total} was={o.was} />
                  {offer && <span className="until">jusqu’au {dayText(offer.lastDay)}</span>}
                </div>
                <p className="facts">
                  {many
                    ? `${o.pieces} tableaux encadrés 30\u00a0×\u00a040\u00a0cm, livraison offerte ${SHIP_ZONE}`
                    : `30\u00a0×\u00a040\u00a0cm · cadre inclus · livraison offerte ${SHIP_ZONE}`}
                </p>
                <Tiles options={options} sel={sel} onPick={setSel} />
                <WoodPicker wood={wood} onPick={pickWood} />
                <div className="buy" id="buyMain" ref={buyRef}>
                  <BuyButton option={o} first={sel === 0} variant={inWood(wood)} list="Fiche" fly data-buy />
                </div>
                {o.detail && <p className="ch-d">{o.detail}</p>}
                {!showsWood(p, wood) && (
                  <p className="fnote">
                    <span className="disc" style={{ backgroundImage: `url(${WOODS[wood].swatch})` }} />
                    <span>
                      Les photos agrandissent {p.isBundle ? 'ces tableaux' : 'ce tableau'} et montrent un autre cadre. {p.isBundle ? 'Les vôtres mesurent' : 'Le vôtre mesure'} 30 × 40 cm, en{' '}
                      <b>{WOODS[wood].label.toLowerCase()}</b>.
                    </span>
                  </p>
                )}
                <Deadline price={o.total} later={o.later} />
              </>
            )}

            <ul className="after">
              <li>
                <Icon name="back" />
                Retour sous 14 jours
              </li>
              <li>
                <Icon name="check" />
                Remplacé s’il arrive abîmé
              </li>
              <li>
                <Icon name="lock" />
                Paiement sécurisé
              </li>
            </ul>
            <Details product={p} pieces={o.pieces} />
            {quote && (
              <figure className="said">
                <q>{quote.q}</q>
                <figcaption>
                  {quote.a} · {quote.d}
                  {quote.src && ` · avis ${quote.src}`}
                </figcaption>
              </figure>
            )}
            <div className="asks">
              <Faq items={questions(p)} />
            </div>
          </div>
        </div>

        {p.outOfStock ? (
          <p className="why">{p.description}</p>
        ) : (
          <>
            <Scene product={p} wood={wood} />
            <Chooser product={p} options={options} sel={Math.min(sel, options.length - 1)} onPick={setSel} variant={inWood(wood)} wood={wood} />
            <Why product={p} price={options[0].total} was={options[0].was} later={options[0].later} />
          </>
        )}

        {p.gift && p.place && (
          <dl className="forwho">
            <div>
              <dt>À offrir</dt>
              <dd>{p.gift}</dd>
            </div>
            <div>
              <dt>Sa place</dt>
              <dd>{p.place}</dd>
            </div>
          </dl>
        )}

        <section className="sec">
          <div className="sec-head">
            <h2>Avis clients</h2>
          </div>
          <Reviews count={3} not={quote} />
        </section>
        <section className="sec pp-end" style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <h2>Complétez votre mur</h2>
          </div>
          <p className="sub" style={{ margin: '-6px 0 16px' }}>
            <OfferLine />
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
            <b>{sel > 0 ? `${o.pieces} tableaux` : p.name}</b>
            <Price now={o.total} was={o.was} />
          </div>
          <BuyButton option={o} first={sel === 0} variant={inWood(wood)} list="Barre du bas" short className="btn" data-sbuy tabIndex={sticky ? 0 : -1} />
        </div>
      )}
    </div>
  )
}

/** Les questions que l'on se pose le doigt sur le bouton : elles sont juste dessous. Réponses des conditions de vente. */
function questions(p: Product): [string, string | string[]][] {
  const lot = p.bundleSize ?? 0
  return [
    [
      'Quelle place sur mon mur ?',
      lot
        ? `Chaque tableau mesure 30 × 40 cm, à peu près une feuille A3, plus le cadre. Côte à côte, comptez ${lot === 3 ? 'un peu plus d’un mètre' : 'environ 75 cm'} de mur.`
        : '30 × 40 cm, à peu près une feuille A3, plus le cadre. Seul, il va bien dans une entrée ou au-dessus d’un bureau. Au-dessus d’un canapé, prenez-en deux ou trois.',
    ],
    [
      'Quand vais-je le recevoir ?',
      `Expédition sous ${shipDays(false)}, avec un numéro de suivi envoyé par email. Comptez ensuite 3 à 5 jours ouvrés en France, et jusqu’à 8 jours ailleurs en Europe.`,
    ],
    [
      'Et s’il ne me plaît pas ?',
      `Vous avez 14 jours après réception pour nous ${lot ? 'les' : 'le'} retourner, dans ${lot ? 'leur' : 'son'} emballage d’origine et en parfait état, et nous vous remboursons. Les frais de retour sont à votre charge.`,
    ],
    ['Et s’il arrive abîmé ?', 'Envoyez-nous des photos du colis et du tableau dans les 48 heures : nous vous en envoyons un autre, sans frais.'],
    ['C’est pour offrir ?', 'Au moment du paiement, indiquez l’adresse de la personne : le colis part directement chez elle.'],
  ]
}
