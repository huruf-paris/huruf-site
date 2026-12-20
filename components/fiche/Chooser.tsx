'use client'

/**
 * « Un, deux ou trois ? » en grand : le même choix que les cases au-dessus du bouton d'achat, avec la
 * photo de ce que l'on reçoit. Le choix, le bois et la taille sont partagés avec le haut de la fiche.
 */
import Link from 'next/link'
import Photos from '../Photos'
import BuyButton from './BuyButton'
import Tiles from './Tiles'
import { kind, photosOfOption, type Option } from './options'
import type { Variant } from '../useAdd'
import { DEFAULT_WOOD } from '@/data/site'
import { hrefOf, type Product, type Wood } from '@/data/products'

interface Props {
  product: Product
  options: Option[]
  sel: number
  onPick: (i: number) => void
  variant: Variant
  /** Tableaux : les photos suivent le bois */
  wood?: Wood
  /** Affiches, pendant une offre : prix rouges */
  hot?: boolean
}

/** « Un, deux ou trois ? », « Une ou quatre ? », « Le duo ou le trio ? », « Avec ou sans Hulm ? » */
function question(p: Product, options: Option[]): string {
  const next = options[1]
  if (next.ask) return next.ask
  if (p.isBundle && next.add.length > 1) return `Avec ou sans ${next.see?.name}\u00a0?`
  const names = options.map((x, i) => (i ? x.label.toLowerCase() : x.label))
  return `${names.slice(0, -1).join(', ')} ou ${names[names.length - 1]}\u00a0?`
}

export default function Chooser({ product: p, options, sel, onPick, variant, wood = DEFAULT_WOOD, hot }: Props) {
  if (options.length < 2) return null
  const o = options[sel]

  return (
    <section className="choose" id="ensemble" aria-labelledby="chooseT">
      {/* Toutes les photos sont là, l'une sur l'autre : le choix et le bois passent en fondu, sans attente */}
      <div className="ch-img">
        {options.map((x) => (
          <Photos key={x.label} className={x === o ? undefined : 'off'} srcs={photosOfOption(x, wood)} sizes="(max-width: 899px) 100vw, 590px" />
        ))}
      </div>
      <div className="ch-txt">
        <h2 className="h2" id="chooseT">
          {question(p, options)}
        </h2>
        {o.line && <p className="ch-cap">{o.line}</p>}
        <Tiles options={options} sel={sel} onPick={onPick} hot={hot} />
        <div id="chooseBuy">
          <BuyButton option={o} first={sel === 0} variant={variant} list="Un, deux ou trois" data-choose-add />
        </div>
        {o.see && (
          <p className="ch-d">
            <Link className="lnk" href={hrefOf(o.see)}>
              Voir {kind(o.see)}
            </Link>
          </p>
        )}
      </div>
    </section>
  )
}
