'use client'

import { useMemo, useState } from 'react'
import PosterCard from './PosterCard'
import Rooms from './Rooms'
import { useNow } from '../NowProvider'
import Promises from '../Promises'
import { AFFICHE_FAMILIES, selection, startPrice } from '@/data/affiches'
import type { PosterInfo, Product } from '@/data/products'
import { offerAt } from '@/lib/aov'

type Tab = 'toutes' | 'seules' | 'lots' | PosterInfo['family']
type Sort = 'def' | 'asc' | 'desc'

const TABS: [Tab, string][] = [
  ['toutes', 'Toutes'],
  ['seules', 'Affiches seules'],
  ['lots', 'Duos, trios, lots'],
  ...AFFICHE_FAMILIES.map((f): [Tab, string] => [f.id, f.title]),
]

const inTab = (p: Product, tab: Tab) =>
  tab === 'toutes' || (tab === 'seules' ? !p.isBundle : tab === 'lots' ? Boolean(p.isBundle) : p.poster?.family === tab)

const nb = (n: number, one: string) => (n ? `${n} ${one}${n > 1 ? 's' : ''}` : '')
/** « 11 affiches et 8 lots » */
const total = (list: Product[]) => {
  const lots = list.filter((p) => p.isBundle).length
  return [nb(list.length - lots, 'affiche'), nb(lots, 'lot')].filter(Boolean).join(' et ')
}

/** Les affiches sans cadre : la même page que la boutique des tableaux (onglets, tri, grille), jamais mélangée avec elle. */
export default function AffichesView() {
  const { now } = useNow()
  const [tab, setTab] = useState<Tab>('toutes')
  const [sort, setSort] = useState<Sort>('def')
  const family = AFFICHE_FAMILIES.find((f) => f.id === tab)

  const list = useMemo(() => {
    const l = selection().filter((p) => inTab(p, tab))
    if (sort === 'asc') l.sort((a, b) => startPrice(a) - startPrice(b))
    else if (sort === 'desc') l.sort((a, b) => startPrice(b) - startPrice(a))
    return l
  }, [tab, sort])

  return (
    <div className="view">
      <div className="wrap">
        <div className="shop-top">
          <div>
            <h1>Affiches sans cadre</h1>
            <p className="sub" id="shopCount">
              {total(list)} · calligraphie arabe · cinq tailles
            </p>
            {family && <p className="sub offer-l">{family.sub}</p>}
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
        <div className="tabs" role="group" aria-label="Filtrer les affiches" id="shopTabs">
          {TABS.map(([k, label]) => (
            <button key={k} className="tab" type="button" data-tab={k} aria-pressed={k === tab} onClick={() => setTab(k)}>
              {label}
            </button>
          ))}
        </div>
        <div className="grid" id="shopGrid">
          {list.map((p, i) => (
            <PosterCard key={p.id} product={p} priority={i < 2} />
          ))}
        </div>
        <p className="small center">
          Les cadres des photos donnent une idée, ils ne sont pas fournis.
          {offerAt(now) && ' Prix barré d’un lot\u00a0: ses affiches achetées à l’unité.'}
        </p>
        <Rooms />
        <Promises posters />
      </div>
      <div className="shop-end" />
    </div>
  )
}
