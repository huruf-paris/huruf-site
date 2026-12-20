import { eur } from '@/lib/format'

const cents = (n: number) => Math.round(n * 100)

interface Props {
  now: number
  /** Le prix barré. Absent, ou pas plus haut que `now` : rien n'est barré */
  was?: number
  /**
   * En rouge même sans prix barré : les affiches pendant une offre, pour que les deux parties de la
   * boutique aient les mêmes couleurs
   */
  hot?: boolean
  /** « dès 17,99 € » */
  from?: boolean
}

/** Le prix à payer. Réduit : en rouge, avec le prix habituel barré à côté. Hors d'une offre, rien n'est rouge. */
export default function Price({ now, was = now, hot = false, from = false }: Props) {
  const start = from && <small>dès </small>
  if (cents(was) <= cents(now))
    return (
      <span className={hot ? 'px hot' : 'px'}>
        {start}
        {eur(now)}
      </span>
    )
  return (
    <span className="px cut">
      {start}
      <b>{eur(now)}</b>{' '}
      <s>
        <span className="sr">au lieu de </span>
        {eur(was)}
      </s>
    </span>
  )
}

/** La pastille rouge « −15 % », ou rien s'il n'y a pas de remise */
export function Cut({ now, was }: { now: number; was: number }) {
  const n = cents(was) > cents(now) ? Math.round((1 - now / was) * 100) : 0
  return n > 0 ? <span className="pct">−{n}&nbsp;%</span> : null
}
