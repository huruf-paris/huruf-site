'use client'

import { Fragment } from 'react'
import Link from 'next/link'
import Price from '../Price'
import { useNow } from '../NowProvider'
import { getAffiche, lowestAffiche, startPrice } from '@/data/affiches'
import { CALENDAR } from '@/data/calendrier'
import { listedProducts, priceOf } from '@/data/products'
import { priceNow, totalsOf } from '@/lib/aov'
import { eur } from '@/lib/format'

/**
 * « Selon votre budget » : du moins cher au plus cher, aux prix du moment. `free` met le calendrier à colorier en
 * premier, tant qu'il sert encore.
 */
export default function Budget({ free = false }: { free?: boolean }) {
  const { now } = useNow()
  const list = listedProducts()
  const one = list.filter((p) => !p.isBundle).sort((a, b) => priceOf(a, now) - priceOf(b, now))[0]
  const trio = list.filter((p) => p.bundleSize === 3).sort((a, b) => priceOf(a, now) - priceOf(b, now))[0]
  const duo = getAffiche('duo-hubb-rahma')
  const single = priceNow(priceOf(one, now), now)
  const two = totalsOf([{ unitPrice: priceOf(one, now), quantity: 2 }], now)
  const three = priceNow(priceOf(trio, now), now)

  const rows: [React.ReactNode, string, string][] = [
    ['Gratuit', 'Le calendrier à colorier, imprimé chez vous', CALENDAR.path],
    [<Fragment key="a">dès {eur(lowestAffiche())}</Fragment>, 'Une affiche sans cadre, en 21 × 30 cm', '/affiches'],
    ...(duo ? [[<Fragment key="d">dès {eur(startPrice(duo))}</Fragment>, 'Deux affiches assorties, sans cadre', '/affiches'] as [React.ReactNode, string, string]] : []),
    [<Price key="1" now={single.now} was={single.was} />, 'Un tableau de 30 × 40 cm, déjà dans son cadre', '/boutique'],
    [<Price key="2" now={two.total} was={two.was} />, 'Deux tableaux encadrés, au choix', '/boutique'],
    [<Price key="3" now={three.now} was={three.was} />, 'Un trio encadré, pour le mur du canapé', '/boutique/lots'],
  ]

  return (
    <div className="dl budget">
      {rows.slice(free ? 0 : 1).map(([price, what, href]) => (
        <p key={what}>
          <span className="b-px">{price}</span>
          <Link href={href}>{what.replace(/(\d) × (\d+) cm/, '$1\u00a0×\u00a0$2\u00a0cm')}</Link>
        </p>
      ))}
    </div>
  )
}
