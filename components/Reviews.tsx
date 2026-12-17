import Icon from './Icon'
import { REVIEWS } from '@/data/site'

/** Avis réels, toujours les mêmes partout. Ni nombre d'avis, ni note moyenne. */
export default function Reviews({ count }: { count: number }) {
  return (
    <div className="revs" tabIndex={0} aria-label="Avis clients">
      {REVIEWS.slice(0, count).map((r) => (
        <figure className="rev" key={r.a + r.d}>
          <span className="stars" aria-label="5 étoiles sur 5">
            {[0, 1, 2, 3, 4].map((i) => (
              <Icon key={i} name="star" />
            ))}
          </span>
          <q>{r.q}</q>
          <figcaption className="who">
            <span>
              <b>{r.a}</b> · {r.d}
            </span>
            {r.src && <span className="src">{r.src}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
