/**
 * Les choix de la fiche d'une affiche, dans la taille choisie : une, deux, trois, ou le lot de quatre.
 * Le même modèle que les tableaux (components/fiche/options.ts) : mêmes cases, même grande photo.
 *
 * Ce qui change, ce sont les prix. Une affiche seule n'a pas de prix barré : elle vient d'arriver, et on ne
 * barre que le prix d'un article déjà vendu (article L112-1-1 du code de la consommation). Deux affiches ou
 * un lot barrent la somme de leurs prix à l'unité, écrite sous le bouton : les ventes par lot ne relèvent
 * pas de cet article, mais l'avantage annoncé doit être vrai (FAQ du MEDEF et de la DGCCRF, 31/05/2022).
 * Hors d'une offre, rien n'est barré, comme pour les tableaux.
 */
import { GOES_WITH, getAffiche, lotsWith, postersOf, shownAffiches, unitsPrice } from '@/data/affiches'
import { priceOf, type Format, type Product } from '@/data/products'
import { AOV_MIN_ITEMS, offerAt, percentAt, totalsOf } from '@/lib/aov'
import { eur } from '@/lib/format'
import { allOf, cap, kind, type Option } from '../fiche/options'

const names = (list: Product[]) => list.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' et $1')

export function posterOptions(p: Product, now: number, format: Format): Option[] {
  const sale = Boolean(offerAt(now))
  const price = (x: Product) => priceOf(x, now, format)

  /** Un choix : un article, ou deux (la remise dès 2 articles est alors comptée) */
  const option = (add: Product[], rest: Pick<Option, 'label' | 'sub'> & Partial<Option>): Option => {
    const parts = add.flatMap((x) => (x.isBundle ? postersOf(x) : [x]))
    const total = totalsOf(add.map((x) => ({ product: x, unitPrice: price(x), quantity: 1 })), now).total
    const apart = unitsPrice(add, format)
    const one = eur(price(parts[0]))
    const less = add.length > 1 ? `, moins ${percentAt(now, AOV_MIN_ITEMS, true)}\u00a0%` : ''
    const detail = add.some((x) => x.isBundle) && add.length > 1
      ? `${add.map((x) => `${x.name} ${eur(price(x))}`).join(' + ')}${less}. À l’unité\u00a0: ${one} l’affiche, soit ${eur(apart)} ${allOf(parts.length)}.`
      : `${names(parts)}\u00a0: ${one} l’affiche seule, soit ${eur(apart)} ${allOf(parts.length)}${less}.`
    return {
      add,
      pieces: parts.length,
      total,
      was: sale ? apart : total,
      tag: apart > total ? `−${Math.round((1 - total / apart) * 100)}\u00a0%` : undefined,
      detail: parts.length > 1 ? detail : undefined,
      ...rest,
    }
  }

  const lot = (x: Product) =>
    option([x], {
      label: p.isBundle ? cap(kind(x)) : { 2: 'Deux', 3: 'Trois', 4: 'Quatre' }[x.bundleSize!],
      sub: x.bundleSize === 4 ? x.name : p.isBundle ? `${x.bundleSize} affiches` : x.bundleSize === 3 ? 'le trio' : `+ ${other(x)}`,
      line: x.hook,
      see: x,
    })
  /** L'autre affiche du duo */
  const other = (duo: Product) => postersOf(duo).find((x) => x.id !== p.id)!.name

  const first = option([p], {
    label: p.isBundle ? cap(kind(p)) : 'Une',
    sub: p.isBundle ? `${p.bundleSize} affiches` : p.name,
    // Une autre photo que celle du haut de la page
    photo: p.images[2],
  })

  // Les lots qui la contiennent : le duo, puis le trio ou le lot de quatre. Pour un lot, le plus grand qui le contient
  const bigger = p.isBundle ? shownAffiches().filter((x) => x.id !== p.id && p.contains!.every((id) => x.contains?.includes(id))) : lotsWith(p)
  const two = bigger.find((x) => x.bundleSize === 2)
  const more = bigger.find((x) => x.bundleSize !== 2)

  const mate = GOES_WITH[p.slug]
  const friend = mate && getAffiche(mate.slug)
  const beside =
    friend &&
    option([p, friend], {
      label: mate.label ?? (p.isBundle ? `Avec ${friend.name}` : 'Deux'),
      sub: p.isBundle && !mate.label ? `${p.bundleSize! + 1} affiches` : `+ ${friend.name}`,
      line: mate.line,
      ask: mate.ask,
      see: friend,
    })

  return [first, two ? lot(two) : beside, more && lot(more)].filter((x): x is Option => Boolean(x))
}
