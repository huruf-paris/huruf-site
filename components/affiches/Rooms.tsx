import { Fragment } from 'react'
import Link from 'next/link'
import { ROOMS, getAffiche } from '@/data/affiches'
import { hrefOf } from '@/data/products'

/** Les pièces qui ont leur page (data/pieces.ts) */
const PAGES: Record<string, string> = { Salon: '/tableau-salon', Cuisine: '/affiche-cuisine', Chambre: '/tableau-chambre' }

/** On cherche souvent une affiche pour un mur, pas pour un mot : les mêmes fiches, rangées par pièce. */
export default function Rooms() {
  return (
    <section className="sec rooms" aria-labelledby="roomsT">
      <div className="sec-head">
        <h2 id="roomsT">Quelle affiche pour quelle pièce&nbsp;?</h2>
      </div>
      <dl className="forwho">
        {ROOMS.map(([room, slugs]) => (
          <div key={room}>
            <dt>{PAGES[room] ? <Link href={PAGES[room]}>{room}</Link> : room}</dt>
            <dd>
              {slugs
                .flatMap((slug) => getAffiche(slug) ?? [])
                .map((p, i, all) => (
                  <Fragment key={p.id}>
                    <Link href={hrefOf(p)}>{p.name}</Link>
                    {i < all.length - 1 && '\u00a0· '}
                  </Fragment>
                ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
