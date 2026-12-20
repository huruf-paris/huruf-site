'use client'

import Link from 'next/link'
import { ideaHref, ideaPhotos, readyIdeas } from '@/data/ideas'
import Photos from '../Photos'
import Price, { Cut } from '../Price'
import { useNow } from '../NowProvider'

/** Accueil : on choisit une personne avant de choisir un tableau. */
export default function Ideas() {
  const { now } = useNow()
  return (
    <section className="sec ideas" id="a-qui" aria-labelledby="aquiT">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="aquiT">À qui pensez-vous ?</h2>
          <Link className="lnk" href="/idees-cadeaux">
            Tout voir
          </Link>
        </div>
        <div className="hscroll idea-row">
          {readyIdeas(now).map((i) => (
            <Link className="idea" key={i.id} href={ideaHref(i)}>
              <span className="idea-img">
                <Photos srcs={ideaPhotos(i, 'noyer')} sizes="(max-width: 899px) 72vw, 280px" />
                <Cut now={i.price} was={i.was} />
              </span>
              <h3>{i.title}</h3>
              <span className="idea-l">{i.line}</span>
              <span className="idea-p">
                {i.names} · <Price now={i.price} was={i.was} />
              </span>
              {i.order && <span className="idea-by">{i.order}</span>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
