/**
 * « Un, deux ou trois ? » : les choix d'une fiche, aux prix du moment (les mêmes que le panier).
 * Servent deux fois sur la page : les cases au-dessus du bouton d'achat, et la grande photo plus bas.
 */
import { priceOf, type Product, type Wood } from '@/data/products'
import { lotContent, pairOf, partnerIn, perPiece, photosOf, trioWith } from '@/data/pairs'
import { offerAt, percentAt, priceNow, totalsOf } from '@/lib/aov'
import { dayText } from '@/lib/dates'
import { eur, eurShort } from '@/lib/format'

export interface Option {
  label: string
  /** Deuxième ligne de la case : ce que l'on ajoute */
  sub: string
  /** Pastille rouge : la remise, ou le prix d'un tableau quand c'est lui le meilleur argument */
  tag?: string
  /** Ce que l'on met au panier : un ou deux articles */
  add: Product[]
  pieces: number
  total: number
  /** Prix habituel, barré */
  was: number
  /** Pendant une offre : ce que le même choix coûtera vraiment le lendemain de la fin */
  later?: number
  line?: string
  /** L'autre article, ou le lot : sa fiche */
  see?: Product
  /** La grande photo de ce choix, quand ce n'est pas la photo de la carte */
  photo?: string
  /** La question au-dessus de la grande photo (« Deux mots, ou quatre ? »). À défaut, elle se fait avec les choix */
  ask?: string
  /** Composition et prix de chaque pièce, comme la loi le demande pour un lot */
  detail?: string
}

const NB = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six']
/** « les deux », « les trois »… : tout ce que l'on prend */
export const allOf = (pieces: number) => `les ${NB[pieces]}`
/** « le trio », « le duo », « les quatre », ou le nom de l'article */
export const kind = (x: Product) => (x.bundleSize === 4 ? allOf(4) : x.bundleSize === 3 ? 'le trio' : x.bundleSize === 2 ? 'le duo' : x.name)
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const unit = (now: number) => (x: Product) => `${x.name} ${eur(priceOf(x, now))}`

function lotDetail(lot: Product, now: number): string {
  const { parts, apart, saving } = lotContent(lot, now)
  const only = lot.only ? ` ${lot.only} n’existe que dans ce trio.` : ''
  const gain = saving > 0 ? ` Séparément, remise comprise : ${eur(apart)}. Vous gagnez ${eur(saving)}.` : ''
  return `À l’unité : ${parts.map(unit(now)).join(', ')}.${only}${gain}`
}

const pct = (total: number, was: number) => (was > total ? `−${Math.round((1 - total / was) * 100)}\u00a0%` : undefined)
/** Pour un lot, le prix d'un tableau dit plus que la remise : c'est là qu'il est le plus bas */
const each = (total: number, pieces: number) => `${eurShort(perPiece(total, pieces))} chacun`

/** Les photos d'un choix : celles de ce que l'on ajoute */
export const photosOfOption = (o: Option, wood: Wood) => (o.photo ? [o.photo] : photosOf(o.add, wood, o.see))

export function optionsOf(p: Product, now: number): Option[] {
  const offer = offerAt(now)
  const alone = priceNow(priceOf(p, now), now)
  const n = p.bundleSize ?? 1
  const list: Option[] = [
    {
      label: p.isBundle ? cap(kind(p)) : 'Un',
      sub: p.isBundle ? `${n} tableaux` : p.name,
      tag: n > 1 ? each(alone.now, n) : pct(alone.now, alone.was),
      add: [p],
      pieces: n,
      total: alone.now,
      was: alone.was,
      detail: p.isBundle ? lotDetail(p, now) : undefined,
    },
  ]

  const pair = pairOf(p, now)
  const other = pair && partnerIn(pair, p)
  if (pair && other) {
    const until = offer ? ` jusqu’au ${dayText(offer.lastDay)}` : ''
    const apart = [p, other].map((x) => (x.isBundle ? `${cap(kind(x))} ${eur(priceOf(x, now))}` : unit(now)(x))).join(' + ')
    list.push({
      label: p.isBundle ? `Avec ${other.name}` : 'Deux',
      sub: p.isBundle ? `${pair.pieces} tableaux` : `+ ${other.name}`,
      tag: pair.lot ? each(pair.price, pair.pieces) : `−${percentAt(now, 2)}\u00a0%`,
      add: pair.lot ? [pair.lot] : [p, other],
      pieces: pair.pieces,
      total: pair.price,
      was: pair.was,
      line: pair.line,
      see: other,
      detail: pair.lot ? lotDetail(pair.lot, now) : `${apart}, moins ${percentAt(now, 2)}\u00a0%${until}.`,
    })
  }

  const trio = trioWith(p)
  if (trio) {
    const { now: total, was } = priceNow(priceOf(trio, now), now)
    list.push({
      label: p.isBundle ? 'Le trio' : 'Trois',
      sub: p.isBundle ? '3 tableaux' : 'le trio',
      tag: each(total, 3),
      add: [trio],
      pieces: 3,
      total,
      was,
      line: trio.place,
      see: trio,
      detail: lotDetail(trio, now),
    })
  }
  if (offer) {
    for (const o of list) {
      o.later = totalsOf(o.add.map((x) => ({ unitPrice: priceOf(x, offer.end), quantity: 1 })), offer.end).total
    }
  }
  return list
}
