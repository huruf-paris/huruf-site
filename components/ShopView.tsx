'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import DuoCard from './DuoCard'
import OfferLine from './OfferLine'
import { useNow } from './NowProvider'
import ProductCard from './ProductCard'
import Promises from './Promises'
import { offerAt, priceNow } from '@/lib/aov'
import { listedProducts, priceOf, type Product, type Tag } from '@/data/products'
import { shownDuos, type ReadyPair } from '@/data/pairs'
import { CATEGORIES } from '@/data/site'

type Filter = Tag | 'tous'
type Sort = 'def' | 'asc' | 'desc'

const nb = (n: number, k: Filter) => (k === 'lot' ? `${n} lot${n > 1 ? 's' : ''}` : `${n} tableau${n > 1 ? 'x' : ''}`)

const price = (x: Product | ReadyPair, now: number) => ('ids' in x ? x.price : priceNow(priceOf(x, now), now).now)

/** Boutique : onglets, tri et grille (2 par ligne sur téléphone, 4 sur ordinateur). */
export default function ShopView({ initial }: { initial: Filter }) {
  const [cur, setCur] = useState<Filter>(initial)
  const [sort, setSort] = useState<Sort>('def')
  const { now } = useNow()
  const all = useMemo(() => listedProducts(), [])

  const list = useMemo(() => {
    const l: (Product | ReadyPair)[] = cur === 'tous' ? all.slice() : all.filter((p) => p.tags.includes(cur))
    // Les duos composés viennent juste après le premier lot
    if (cur === 'lot') l.splice(1, 0, ...shownDuos(now))
    if (sort === 'asc') l.sort((a, b) => price(a, now) - price(b, now))
    else if (sort === 'desc') l.sort((a, b) => price(b, now) - price(a, now))
    return l
  }, [all, cur, sort, now])

  return (
    <div className="view">
      <div className="wrap">
        <div className="shop-top">
          <div>
            <h1>{initial === 'lot' ? 'Triptyques et duos' : 'Tableaux islamiques'}</h1>
            <p className="sub" id="shopCount">
              {nb(list.length, cur)} · calligraphie arabe · cadre inclus
            </p>
            {/* Pendant une offre, le bandeau du haut le dit déjà */}
            {cur === 'lot' && !offerAt(now) && (
              <p className="sub offer-l">
                <OfferLine />
              </p>
            )}
          </div>
          <label className="sort" htmlFor="sortSel">
            Trier
            <select id="sortSel" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="def">Sélection</option>
              <option value="asc">Prix croissant</option>
              <option value="desc">Prix décroissant</option>
            </select>
          </label>
        </div>
        <div className="tabs" role="group" aria-label="Filtrer les tableaux" id="shopTabs">
          {CATEGORIES.map(([k, label]) => (
            <button key={k} className="tab" type="button" data-tab={k} aria-pressed={k === cur} onClick={() => setCur(k)}>
              {label}
            </button>
          ))}
        </div>
        <div className="grid" id="shopGrid">
          {list.length ? (
            list.map((x, i) => ('ids' in x ? <DuoCard key={x.id} duo={x} /> : <ProductCard key={x.id} product={x} priority={i < 2} />))
          ) : (
            <p className="empty-note">Aucun tableau dans ce filtre.</p>
          )}
        </div>
        <p className="small center">
          Vous avez déjà un cadre ? <Link href="/affiches">Voir nos affiches sans cadre</Link>
        </p>
        <Promises />
      </div>
      <div className="shop-end" />
    </div>
  )
}
