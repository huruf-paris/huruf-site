import Price from '../Price'
import type { Option } from './options'

interface Props {
  options: Option[]
  sel: number
  onPick: (i: number) => void
  /** Affiches, pendant une offre : le prix reste rouge même quand rien n'est barré */
  hot?: boolean
}

/** Un, deux ou trois : le lot se choisit d'un doigt, avec son prix. « Un » est toujours coché d'avance. */
export default function Tiles({ options, sel, onPick, hot }: Props) {
  if (options.length < 2) return null
  return (
    <div className={`tiles n${options.length}`} role="group" aria-label={options[0].add[0].poster ? 'Combien d’affiches\u00a0?' : 'Combien de tableaux\u00a0?'}>
      {options.map((o, i) => (
        <button key={o.label} type="button" aria-pressed={i === sel} data-choose={i} onClick={() => onPick(i)}>
          {o.tag && <em className={o.was > o.total ? undefined : 'calm'}>{o.tag}</em>}
          <strong>{o.label}</strong>
          <small>{o.sub}</small>
          <Price now={o.total} was={o.was} hot={hot} />
        </button>
      ))}
    </div>
  )
}
