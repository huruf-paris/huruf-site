'use client'

import { useMemo, useState } from 'react'
import ProductCard from './ProductCard'
import Promises from './Promises'
import { listedProducts, priceOf, type Tag } from '@/data/products'
import { CATEGORIES } from '@/data/site'

type Filter = Tag | 'tous'
type Sort = 'def' | 'asc' | 'desc'

const nb = (n: number, k: Filter) => (k === 'lot' ? `${n} lot${n > 1 ? 's' : ''}` : `${n} tableau${n > 1 ? 'x' : ''}`)

/** Boutique : onglets, tri et grille (2 par ligne sur téléphone, 4 sur ordinateur). */
export default function ShopView({ initial }: { initial: Filter }) {
  const [cur, setCur] = useState<Filter>(initial)
  const [sort, setSort] = useState<Sort>('def')
  const all = useMemo(() => listedProducts(), [])

  const list = useMemo(() => {
    const l = cur === 'tous' ? all.slice() : all.filter((p) => p.tags.includes(cur))
    if (sort === 'asc') l.sort((a, b) => priceOf(a) - priceOf(b))
    else if (sort === 'desc') l.sort((a, b) => priceOf(b) - priceOf(a))
    return l
  }, [all, cur, sort])

  return (
    <div className="view">
      <div className="wrap">
        <div className="shop-top">
          <div>
            <h1>{initial === 'lot' ? 'Les lots' : 'Tous les tableaux'}</h1>
            <p className="sub" id="shopCount">
              {nb(list.length, cur)} · 30 × 40 cm · cadre inclus
            </p>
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
            list.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 2} />)
          ) : (
            <p className="empty-note">Aucun tableau dans ce filtre.</p>
          )}
        </div>
        <Promises />
      </div>
      <div className="shop-end" />
    </div>
  )
}
