'use client'

import Link from 'next/link'
import Price from '../Price'
import { useNow } from '../NowProvider'
import { getAffiche, startPrice } from '@/data/affiches'
import { listedProducts, priceOf, type Product } from '@/data/products'
import { priceNow } from '@/lib/aov'
import { eur } from '@/lib/format'

/** « Allahu Akbar sur fond pêche » : un mot qui existe en plusieurs tableaux */
const full = (p: Product) => (p.subtitle.startsWith('Édition ') && !p.isBundle ? `${p.name} ${p.subtitle.slice(8).replace('pêche', 'sur fond pêche')}` : p.name)

/** Sous un conseil : le tableau ou l'affiche dont on vient de parler, avec son prix du moment. Un article épuisé disparaît. */
export default function PickLinks({ hrefs }: { hrefs: string[] }) {
  const { now } = useNow()
  const list = hrefs.flatMap((href) => {
    const slug = href.slice(href.lastIndexOf('/') + 1)
    return (href.startsWith('/affiches/') ? getAffiche(slug) : listedProducts().find((p) => p.slug === slug)) ?? []
  })
  return (
    <span className="wlinks picks">
      {list.map((p) => {
        const { now: price, was } = priceNow(priceOf(p, now), now)
        return p.poster ? (
          <Link key={p.id} href={`/affiches/${p.slug}`}>
            {p.name}, {p.isBundle ? 'affiches' : 'affiche'} sans cadre <span className="px">dès {eur(startPrice(p))}</span>
          </Link>
        ) : (
          <Link key={p.id} href={`/boutique/${p.slug}`}>
            {full(p)}, déjà encadré <Price now={price} was={was} />
          </Link>
        )
      })}
    </span>
  )
}
