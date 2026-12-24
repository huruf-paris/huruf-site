'use client'

/**
 * Trois questions, trois réponses ouvertes, jamais repliées : pourquoi ce mot, pourquoi maintenant, pourquoi ici.
 * Les mêmes pour un tableau et pour une affiche. « Pourquoi maintenant ? » ne donne que de vraies dates,
 * calculées à l'heure de Paris (lib/dates.ts, lib/aov.ts, data/moments.ts).
 */
import Link from 'next/link'
import Compare from '../Compare'
import Price from '../Price'
import { useNow } from '../NowProvider'
import { ORIGINS } from '@/data/affiches'
import type { Product } from '@/data/products'
import { lastOrderDay, nextMoment } from '@/data/moments'
import { offerAt } from '@/lib/aov'
import { addDays, dayText, parisDay, shipBy } from '@/lib/dates'
import { eur } from '@/lib/format'

interface Props {
  product: Product
  price: number
  was: number
  /** Le prix du lendemain de l'offre */
  later?: number
}

/** « ce tableau », « ce trio », « cette affiche », « ces quatre affiches » */
const thisOne = (p: Product) =>
  p.bundleSize === 4 ? 'ces quatre affiches' : p.bundleSize === 3 ? 'ce trio' : p.bundleSize === 2 ? 'ce duo' : p.poster ? 'cette affiche' : 'ce tableau'

const TOPICS = { mots: ['ce mot', 'ces mots'], versets: ['ce verset', 'ces versets'], verger: ['ce fruit', 'ces fruits'] }
/** « ce mot », « ces mots », « ce verset », « ces fruits », « Makkah » */
const topicOf = (p: Product) =>
  p.poster ? (p.poster.topic ?? TOPICS[p.poster.family][p.isBundle ? 1 : 0]) : p.isBundle || p.name.includes(' ') ? 'ces mots' : 'ce mot'

/** « Il est déjà au mur. » s'accorde avec une affiche, ou avec un lot */
const agree = (text: string, p: Product) => {
  const it = p.isBundle ? (p.poster ? 'Elles sont' : 'Ils sont') : p.poster ? 'Elle est' : 'Il est'
  return text.replace('Il est', it)
}

/** « Pourquoi chez Hurûf ? » : ce qui est vrai de cette pièce-là */
const ours = (p: Product) =>
  !p.poster
    ? 'Tout est compris. Il ne manque qu’un clou.'
    : p.poster.origin
      ? ORIGINS[p.poster.origin][p.isBundle ? 'many' : 'one']
      : 'Le dessin est à nous, du premier point au dernier.'

export default function Why({ product: p, price, was, later }: Props) {
  const { now } = useNow()
  const today = parisDay(now)
  const offer = offerAt(now)
  const moment = p.moments && nextMoment(p.moments, today, p.poster)

  const dates: { day: string; text: React.ReactNode; hot?: boolean }[] = [
    { day: shipBy(today, p.poster), text: 'Au plus tard, votre colis est parti.' },
    ...(offer && later
      ? [
          { day: offer.lastDay, text: <>Dernier jour à {eur(price)}.</>, hot: true },
          { day: addDays(offer.lastDay, 1), text: <>Ce sera {eur(later)}.</> },
        ]
      : []),
    // Pas de prix qui remonte : le vrai délai est le dernier jour pour l'avoir à temps
    ...(moment && !later ? [{ day: lastOrderDay(moment, p.poster), text: 'Dernier jour pour commander à temps en France.', hot: true }] : []),
    ...(moment ? [{ day: moment.day, text: agree(moment.text, p) }] : []),
  ]
  dates.sort((a, b) => (a.day < b.day ? -1 : 1))

  return (
    <section className="why" aria-labelledby="whyT">
      <h2 className="h2" id="whyT">
        Pourquoi {thisOne(p)}&nbsp;?
      </h2>
      <div className="why-g">
        <div>
          <h3>Pourquoi {topicOf(p)}&nbsp;?</h3>
          {p.poster?.says?.map((s) => (
            <blockquote key={s.from}>
              «&nbsp;{s.q}&nbsp;»<cite>{s.from}</cite>
            </blockquote>
          ))}
          <p>{p.poster ? p.poster.why : p.description}</p>
          {p.poster && <p>{p.poster.idea}</p>}
          {p.poster?.guide && (
            <p>
              <Link className="lnk" href={p.poster.guide[0]}>
                {p.poster.guide[1]}
              </Link>
            </p>
          )}
        </div>
        <div>
          <h3>Pourquoi maintenant ?</h3>
          <ol className="cal">
            <li>
              <b>Aujourd’hui</b>
              <span>
                Vous commandez, à <Price now={price} was={was} hot={Boolean(offer)} />
              </span>
            </li>
            {dates.map(({ day, text, hot }) => (
              <li key={day + String(hot)} className={hot ? 'hot' : undefined}>
                <b>{dayText(day)}</b>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3>Pourquoi chez Hurûf ?</h3>
          <p>{ours(p)}</p>
          <Compare poster={p.poster} />
        </div>
      </div>
    </section>
  )
}
