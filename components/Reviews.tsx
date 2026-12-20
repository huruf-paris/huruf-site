import Icon from './Icon'
import { REVIEWS, type Review } from '@/data/site'

/** Avis réels, toujours les mêmes partout. Ni nombre d'avis, ni note moyenne. `not` : celui déjà cité plus haut dans la page. */
export default function Reviews({ count, not }: { count: number; not?: Review }) {
  return (
    <div className="revs" role="region" tabIndex={0} aria-label="Avis clients">
      {REVIEWS.filter((r) => r !== not)
        .slice(0, count)
        .map((r) => (
        <figure className="rev" key={r.a + r.d}>
          <span className="stars" role="img" aria-label="5 étoiles sur 5">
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
