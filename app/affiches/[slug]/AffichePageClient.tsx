'use client'

/**
 * Fiche d'une affiche sans cadre, ou d'un lot : le même modèle et les mêmes blocs que la fiche d'un tableau,
 * avec la taille à la place du bois. Sur téléphone (390 × 664), le premier écran montre sans défiler : la photo,
 * le nom, le sens, le prix, « sans cadre », une, deux ou trois affiches, les cinq tailles et le bouton.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import Faq from '@/components/Faq'
import Icon from '@/components/Icon'
import Price from '@/components/Price'
import Reviews from '@/components/Reviews'
import { useNow } from '@/components/NowProvider'
import type { Variant } from '@/components/useAdd'
import PosterCard from '@/components/affiches/PosterCard'
import PosterCut from '@/components/affiches/PosterCut'
import SizeGuide from '@/components/affiches/SizeGuide'
import SizePicker from '@/components/affiches/SizePicker'
import { posterOptions } from '@/components/affiches/options'
import BuyButton from '@/components/fiche/BuyButton'
import Chooser from '@/components/fiche/Chooser'
import Deadline from '@/components/fiche/Deadline'
import Details from '@/components/fiche/Details'
import ForWhom from '@/components/fiche/ForWhom'
import Gallery from '@/components/fiche/Gallery'
import Scene from '@/components/fiche/Scene'
import Tiles from '@/components/fiche/Tiles'
import Why from '@/components/fiche/Why'
import { useStickyBuy } from '@/components/fiche/useStickyBuy'
import { SIZE_NOTES } from '@/data/affiches'
import { FORMATS, defaultFormat, formatFor, priceOf, type Format, type Product } from '@/data/products'
import { perPiece } from '@/data/pairs'
import { NO_FRAME, REVIEWS, SHIP_ZONE } from '@/data/site'
import { trackViewItem } from '@/lib/analytics'
import { AOV_MIN_ITEMS, offerAt, percentAt } from '@/lib/aov'
import { shipDays } from '@/lib/dates'
import { eurShort } from '@/lib/format'
import { reducedMotion } from '@/lib/motion'

/** La taille choisie reste la même d'une affiche à l'autre, le temps de la visite */
const SIZE_KEY = 'huruf_taille'

/** Un vrai avis sur le soin et l'envoi. Il parle d'un tableau, et c'est écrit dessous */
const QUOTE = REVIEWS.find((r) => /soigné/.test(r.q))

interface Props {
  product: Product
  /** Lot : ses affiches, de gauche à droite */
  parts: Product[]
  related: Product[]
  /** La taille demandée par l'adresse (/affiches/nour/50x70) : elle passe avant la dernière choisie */
  size?: Format
}

export default function AffichePageClient({ product: p, parts, related, size }: Props) {
  const { now } = useNow()
  const sale = Boolean(offerAt(now))
  const percent = `−${percentAt(now, AOV_MIN_ITEMS, true)}\u00a0%`
  const [format, setFormat] = useState<Format>(size ?? defaultFormat(p))
  const options = useMemo(() => posterOptions(p, now, format), [p, now, format])
  // « Une » d'abord : on ne coche jamais d'avance un choix plus cher que l'affiche que l'on est venu voir
  const [picked, setSel] = useState(0)
  const sel = Math.min(picked, options.length - 1)
  const o = options[sel]
  const many = o.pieces > 1
  const variant: Variant = { frameColor: NO_FRAME, format }
  const buyRef = useRef<HTMLDivElement>(null)
  const sticky = useStickyBuy(buyRef, 'chooseBuy')
  // « Dans ce lot » attend que toutes ses affiches se vendent aussi seules
  const alone = parts.every((x) => !x.outOfStock) ? parts : []

  useEffect(() => {
    try {
      if (size) sessionStorage.setItem(SIZE_KEY, size)
      else setFormat(formatFor(p, sessionStorage.getItem(SIZE_KEY)))
    } catch {
      // stockage bloqué : on garde la taille proposée d'abord
    }
  }, [p, size])

  const pick = (f: Format) => {
    setFormat(f)
    try {
      sessionStorage.setItem(SIZE_KEY, f)
    } catch {
      // rien à faire
    }
  }

  const priceIn = (f: Format) => posterOptions(p, now, f)[sel].total

  /** « Comparer les tailles » : on descend jusqu'au guide, sans changer l'adresse */
  const toGuide = (e: React.MouseEvent) => {
    const guide = document.getElementById('tailles')
    if (!guide) return
    e.preventDefault()
    guide.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
    guide.focus({ preventScroll: true })
  }

  // Fiche vue (Google Analytics, seulement avec accord)
  useEffect(() => {
    const f = size ?? defaultFormat(p)
    trackViewItem({ productId: p.id, productName: p.nameFr, format: FORMATS[f], price: priceOf(p, Date.now(), f) })
  }, [p, size])

  const deal =
    o.add.length > 1
      ? `${percent} dès ${AOV_MIN_ITEMS} articles\u00a0: déjà retirés de ce prix, sans code.`
      : p.isBundle || many
        ? `Avec un autre article, ${percent} en plus sur vos affiches, sans code.`
        : `Avec une deuxième affiche, ${percent} sur les deux, sans code.`

  return (
    <div className="view">
      <div className="wrap">
        <Link className="back" href="/affiches">
          <Icon name="left" />
          Toutes les affiches
        </Link>
        <div className="pp poster" data-slug={p.slug}>
          <Gallery
            name={p.nameFr}
            first={`${p.nameFr}, ${p.subtitle}\u00a0: calligraphie arabe au mur`}
            label={p.isBundle ? 'Photos des affiches' : 'Photos de l’affiche'}
            note={p.isBundle ? 'Vendues sans cadre' : 'Vendue sans cadre'}
            items={p.images.map((src) => ({ t: 'img', src }))}
          />

          <div className="info">
            <div className="ttl">
              <h1 className={p.name.length > 14 ? 'mid' : undefined}>{p.name}</h1>
              {p.nameAr && (
                <span className="ar" lang="ar">
                  {p.nameAr}
                </span>
              )}
            </div>
            <p className="hook">{p.hook}</p>
            <div className="prow" id="price" aria-live="polite">
              <Price now={o.total} was={o.was} hot={sale} />
              <PosterCut price={o.total} was={o.was} now={now} />
              {many && <span className="until">{eurShort(perPiece(o.total, o.pieces))} l’une</span>}
            </div>
            <p className="facts">
              {many ? (
                <>
                  {o.pieces} affiches {FORMATS[format]}, <b>sans cadre</b>, livraison offerte {SHIP_ZONE}
                </>
              ) : (
                <>
                  {FORMATS[format]} · <b>sans cadre</b> · livraison offerte {SHIP_ZONE}
                </>
              )}
            </p>
            <Tiles options={options} sel={sel} onPick={setSel} hot={sale} />
            <SizePicker product={p} format={format} priceIn={priceIn} onPick={pick} />
            <div className="buy" id="buyMain" ref={buyRef}>
              <BuyButton option={o} first={sel === 0} variant={variant} list="Fiche affiche" fly data-buy />
            </div>
            {o.detail && <p className="ch-d">{o.detail}</p>}
            <p className="fnote">
              <Icon name="cadre" />
              <span>
                {SIZE_NOTES[format]} {many ? 'Vendues' : 'Vendue'} <b>sans cadre</b>&nbsp;: ceux des photos donnent une idée.{' '}
                <a className="lnk" href="#tailles" onClick={toGuide}>
                  Comparer les tailles
                </a>
              </span>
            </p>
            <Deadline price={o.total} deal={deal} poster />

            <ul className="after">
              <li>
                <Icon name="back" />
                Retour sous 14 jours
              </li>
              <li>
                <Icon name="check" />
                Remplacée si elle arrive abîmée
              </li>
              <li>
                <Icon name="lock" />
                Paiement sécurisé
              </li>
            </ul>
            <SizeGuide product={p} format={format} pieces={o.pieces} priceIn={priceIn} onPick={pick} />
            <Details product={p} pieces={o.pieces} />
            {QUOTE && (
              <figure className="said">
                <q>{QUOTE.q}</q>
                <figcaption>
                  {QUOTE.a} · {QUOTE.d} · avis sur un tableau
                </figcaption>
              </figure>
            )}
            <div className="asks">
              <Faq items={questions(p)} />
            </div>
          </div>
        </div>

        <Scene product={p} />
        <Chooser product={p} options={options} sel={sel} onPick={setSel} variant={variant} hot={sale} />
        <Why product={p} price={options[0].total} was={options[0].was} />

        <ForWhom product={p} />

        {alone.length > 0 && <Row title="Dans ce lot" sub="Chaque affiche se vend aussi seule." list={alone} />}

        <section className="sec row">
          <div className="sec-head">
            <h2>Avis clients</h2>
          </div>
          <p className="sub sec-sub">Ils parlent de nos tableaux encadrés. Les affiches viennent d’arriver.</p>
          <Reviews count={3} not={QUOTE} />
        </section>
        <Row title="Complétez votre mur" sub={`${percent} dès ${AOV_MIN_ITEMS} articles, sans code.`} list={related} last />
      </div>

      <div className={`sticky-buy${sticky ? ' on' : ''}`} id="stickyBuy" aria-hidden={!sticky}>
        <div className="t">
          <b>
            {sel > 0 ? `${o.pieces} affiches` : p.name} · {FORMATS[format]}
          </b>
          <Price now={o.total} was={o.was} hot={sale} />
        </div>
        <BuyButton option={o} first={sel === 0} variant={variant} list="Barre du bas" short className="btn" data-sbuy tabIndex={sticky ? 0 : -1} />
      </div>
    </div>
  )
}

function Row({ title, sub, list, last = false }: { title: string; sub: string; list: Product[]; last?: boolean }) {
  return (
    <section className={last ? 'sec pp-end' : 'sec row'}>
      <div className="sec-head">
        <h2>{title}</h2>
      </div>
      <p className="sub sec-sub">{sub}</p>
      <div className="hscroll">
        {list.map((x) => (
          <PosterCard key={x.id} product={x} />
        ))}
      </div>
    </section>
  )
}

/** Les questions que l'on se pose le doigt sur le bouton. Réponses des conditions de vente. */
function questions(p: Product): [string, string | string[]][] {
  const many = Boolean(p.bundleSize)
  const la = many ? 'les' : 'la'
  return [
    [
      `Quand vais-je ${la} recevoir\u00a0?`,
      `${many ? 'Elles sont imprimées' : 'Elle est imprimée'} à la commande\u00a0: comptez ${shipDays(true)} avant l’expédition, avec un numéro de suivi envoyé par email. Ensuite, 3 à 5 jours ouvrés de transport en France, et jusqu’à 8 jours ailleurs en Europe.`,
    ],
    [
      many ? 'Et si elles ne me plaisent pas\u00a0?' : 'Et si elle ne me plaît pas\u00a0?',
      `Vous avez 14 jours après réception pour nous ${la} retourner, dans ${many ? 'leur' : 'son'} emballage d’origine et en parfait état, et nous vous remboursons. Les frais de retour sont à votre charge.`,
    ],
    [
      many ? 'Et si elles arrivent abîmées\u00a0?' : 'Et si elle arrive abîmée\u00a0?',
      'Envoyez-nous des photos du colis et de l’affiche dans les 48 heures\u00a0: nous vous en envoyons une autre, sans frais.',
    ],
    ['C’est pour offrir\u00a0?', 'Au moment du paiement, indiquez l’adresse de la personne\u00a0: le colis part directement chez elle.'],
  ]
}
