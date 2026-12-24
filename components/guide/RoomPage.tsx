import { Children } from 'react'
import type { Metadata } from 'next'
import Image from '@/components/Img'
import Link from 'next/link'
import Faq from '../Faq'
import ProductCard from '../ProductCard'
import PosterCard from '../affiches/PosterCard'
import WallPlan from './WallPlan'
import { getAffiche } from '@/data/affiches'
import { PIECES, type Room } from '@/data/pieces'
import { listedProducts } from '@/data/products'
import { fr } from '@/lib/format'
import { pageMeta, trail } from '@/lib/seo'

export const roomMeta = (r: Room): Metadata =>
  pageMeta({
    title: r.seo,
    description: r.desc,
    path: r.path,
    image: { url: r.image.src, width: r.image.width, height: r.image.height, alt: r.image.alt },
  })

/** Une pièce : le mur, les produits, la bonne taille, quelques conseils. Les textes sont dans data/pieces.ts. */
export default function RoomPage({ room: r }: { room: Room }) {
  const framed = r.framed?.ids.flatMap((id) => listedProducts().find((p) => p.id === id) ?? []) ?? []
  const posters = r.posters.slugs.flatMap((slug) => getAffiche(slug) ?? [])
  const shown = r.image.product ? getAffiche(r.image.product) : undefined

  const rowFramed = r.framed && framed.length > 0 && (
    <Row key="tableaux" id="tableauxT" title={r.framed.title} sub={r.framed.sub} more={r.framed.more}>
      {framed.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </Row>
  )
  const rowPosters = posters.length > 0 && (
    <Row key="affiches" id="affichesT" title={r.posters.title} sub={r.posters.sub} more={r.posters.more}>
      {posters.map((p) => (
        <PosterCard key={p.id} product={p} />
      ))}
    </Row>
  )
  const tips = (
    <section className="sec" aria-labelledby="conseilsT">
      <div className="sec-head">
        <h2 id="conseilsT">{fr(r.tips.title)}</h2>
      </div>
      {r.tips.sub && <p className="sub sec-sub">{fr(r.tips.sub)}</p>}
      <dl className="tips">
        {r.tips.list.map(([t, d]) => (
          <div key={t}>
            <dt>{fr(t)}</dt>
            <dd>{fr(d)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
  const [first, second] = r.first === 'tableaux' ? [rowFramed, rowPosters] : [rowPosters, rowFramed]

  return (
    <div className="wrap page guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trail({ name: r.h1, path: r.path })) }} />
      <div className="guide-top">
        <div className="guide-txt">
          <h1>{r.h1}</h1>
          <p className="sub">{fr(r.sub)}</p>
          <div className="guide-intro">
            <p>{fr(r.intro)}</p>
          </div>
        </div>
        <div>
          <div className="guide-fig sq">
            <Image src={r.image.src} alt={r.image.alt} fill sizes="(max-width: 899px) 100vw, 560px" style={{ objectPosition: r.image.focus }} priority />
          </div>
          {shown && (
            <p className="small">
              Sur la photo : <Link href={`/affiches/${shown.slug}`}>{shown.name}</Link>, {shown.isBundle ? 'des affiches vendues' : 'une affiche vendue'} sans cadre.
            </p>
          )}
        </div>
      </div>

      {first}

      {r.tips.early && tips}

      <section className="sec" aria-labelledby="tailleT">
        <div className="sec-head">
          <h2 id="tailleT">{fr(r.sizes.title)}</h2>
        </div>
        <p className="sub sec-sub">{fr(r.sizes.sub)}</p>
        {r.sizes.plan && <WallPlan />}
        <div className="dl">
          {r.sizes.rows.map(([where, what]) => (
            <p key={where}>
              <b>
                {fr(where)}
                <span className="sr"> : </span>
              </b>{' '}
              {fr(what)}
            </p>
          ))}
        </div>
        <p className="also">{fr(r.sizes.note)}</p>
      </section>

      {second}

      {!r.tips.early && tips}

      {r.colors && (
        <section className="sec" aria-labelledby="couleursT">
          <div className="sec-head">
            <h2 id="couleursT">{fr(r.colors.title)}</h2>
          </div>
          <p className="sub sec-sub">{fr(r.colors.sub)}</p>
          <div className="hscroll by3 tones">
            {r.colors.photos.map((p) => (
              <figure key={p.src}>
                <Image src={p.src} alt={p.alt} width={1254} height={1254} sizes="(max-width: 899px) 70vw, 380px" />
                <figcaption>{p.name}</figcaption>
              </figure>
            ))}
          </div>
          <p className="also">{fr(r.colors.note)}</p>
          <div className="dl tints">
            {r.colors.rows.map((c) => {
              const p = getAffiche(c.slug)
              return (
                p && (
                  <p key={c.name}>
                    <b>
                      <i style={{ background: c.hex }} aria-hidden="true" />
                      {c.name}
                      <span className="sr"> : </span>
                    </b>{' '}
                    <span className="tx">
                      <Link href={`/affiches/${c.slug}`}>{p.name}</Link>, {fr(c.text)}
                    </span>
                  </p>
                )
              )
            })}
          </div>
        </section>
      )}

      <section className="sec tight" aria-labelledby="questionsT">
        <div className="sec-head">
          <h2 id="questionsT">Questions</h2>
        </div>
        <Faq items={r.faq.map(([q, a]) => [fr(q), fr(a)])} />
        <p className="page-links">
          {PIECES.filter((x) => x.path !== r.path).map((x) => (
            <Link className="lnk" key={x.path} href={x.path}>
              {x.link}
            </Link>
          ))}
          <Link className="lnk" href="/idees-cadeaux/maison">
            Un cadeau de crémaillère
          </Link>
        </p>
      </section>
    </div>
  )
}

function Row({ id, title, sub, more, children }: { id: string; title: string; sub: string; more: [string, string]; children: React.ReactNode }) {
  return (
    <section className="sec" aria-labelledby={id}>
      <div className="sec-head">
        <h2 id={id}>{title}</h2>
        <Link className="lnk" href={more[0]}>
          {more[1]}
        </Link>
      </div>
      <p className="sub sec-sub">{fr(sub)}</p>
      {/* Six cartes : deux rangées de trois sur ordinateur, sans trou */}
      <div className={`hscroll${Children.count(children) === 6 ? ' by3' : ''}`}>{children}</div>
    </section>
  )
}
