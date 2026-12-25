import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Faq from '@/components/Faq'
import PosterCard from '@/components/affiches/PosterCard'
import Budget from '@/components/guide/Budget'
import GiftOf from '@/components/guide/GiftOf'
import PickLinks from '@/components/guide/PickLinks'
import { getAffiche } from '@/data/affiches'
import { GUIDES } from '@/data/cadeaux'
import { IDEA_TABS, readyIdeas } from '@/data/ideas'
import { openMoments, orderDay } from '@/data/moments'
import { parisDay, shipDays } from '@/lib/dates'
import { fr } from '@/lib/format'
import { pageMeta, trail } from '@/lib/seo'

export const dynamicParams = false

/** Une page par idée prête à vendre : son tableau doit être en stock */
export const generateStaticParams = () => readyIdeas(Date.now()).filter((i) => GUIDES[i.id]).map((i) => ({ idee: i.id }))

type Props = { params: Promise<{ idee: string }> }

const find = (id: string) => {
  const idea = readyIdeas(Date.now()).find((i) => i.id === id)
  return idea && GUIDES[id] ? { idea, guide: GUIDES[id] } : undefined
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idee } = await params
  const found = find(idee)
  if (!found) return {}
  const { idea, guide } = found
  return pageMeta({
    title: guide.seo,
    description: guide.desc,
    path: `/idees-cadeaux/${idee}`,
    image: { url: getAffiche(guide.posters[0])?.cover ?? idea.products[0].cover, width: 1254, height: 1254, alt: guide.h1 },
  })
}

/** « Jusqu'à quand commander pour l'Aïd ? » : les vraies dates, pour un tableau et pour une affiche, tant qu'elles ne sont pas passées. L'Aïd d'abord. */
function lastDays(moments: string[] = []): [string, string][] {
  const day = parisDay(Date.now())
  const posters = openMoments(moments, day, true)
  return openMoments(moments, day)
    .reverse()
    .map((m) => [
      `Jusqu’à quand commander ${m.id === 'aid' ? 'pour l’Aïd' : 'pour le début du Ramadan'} ?`,
      `${posters.includes(m) ? `Une affiche sans cadre : jusqu’au ${orderDay(m, true)} inclus, elle est imprimée à la commande. ` : ''}Un tableau encadré : jusqu’au ${orderDay(m)} inclus. ${
        posters.includes(m) ? 'Ces dates valent' : 'Cette date vaut'
      } pour la France ; comptez quelques jours de plus ailleurs en Europe.`,
    ])
}

export default async function IdeaPage({ params }: Props) {
  const { idee } = await params
  const found = find(idee)
  if (!found) notFound()
  const { idea, guide } = found
  const posters = guide.posters.flatMap((slug) => getAffiche(slug) ?? [])
  const others = IDEA_TABS.filter((i) => i.id !== idee && GUIDES[i.id])
  const questions: [string, string][] = [
    ...lastDays(idea.moments),
    ...guide.faq,
    ['Le colis peut-il partir directement chez la personne ?', 'Oui. Au moment du paiement, indiquez son adresse de livraison. Nous livrons en Europe.'],
    [
      'Combien de temps avant faut-il commander ?',
      `Un tableau part sous ${shipDays(false)}. Une affiche part sous ${shipDays(true)}, le temps de l’imprimer. Ajoutez 3 à 5 jours ouvrés de transport en France.`,
    ],
  ]

  return (
    <div className="wrap page guide">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(trail({ name: 'Idées cadeaux', path: '/idees-cadeaux' }, { name: idea.tab, path: `/idees-cadeaux/${idee}` })),
        }}
      />
      <div className="page-head">
        <h1>{fr(guide.h1)}</h1>
        <p className="sub">{fr(guide.sub)}</p>
        <div className="guide-intro">
          {guide.intro.map((t) => (
            <p key={t}>{fr(t)}</p>
          ))}
        </div>
      </div>

      <div className="gifts one">
        <GiftOf id={idee} />
      </div>

      <section className="sec" aria-labelledby="conseilsT">
        <div className="sec-head">
          <h2 id="conseilsT">Avant de choisir</h2>
        </div>
        <dl className="tips">
          {guide.tips.map(([t, d, hrefs]) => (
            <div key={t}>
              <dt>{fr(t)}</dt>
              <dd>
                {fr(d)}
                {hrefs && <PickLinks hrefs={hrefs} />}
              </dd>
            </div>
          ))}
        </dl>
        {guide.links && (
          <p className="page-links">
            {guide.links.map(([href, text]) => (
              <Link className="lnk" key={href} href={href}>
                {text}
              </Link>
            ))}
          </p>
        )}
      </section>

      {posters.length > 0 && (
        <section className="sec" aria-labelledby="affichesT">
          <div className="sec-head">
            <h2 id="affichesT">En affiche, sans cadre</h2>
            <Link className="lnk" href="/affiches">
              Tout voir
            </Link>
          </div>
          <p className="sub sec-sub">Le papier seul, en cinq tailles. Pour un mur que vous connaissez bien, ou un cadre que la personne a déjà.</p>
          <div className="hscroll">
            {posters.map((p) => (
              <PosterCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className="sec" aria-labelledby="carteT">
        <div className="sec-head">
          <h2 id="carteT">À écrire sur la carte</h2>
        </div>
        <div className="cards-say">
          {guide.card.map((c) => (
            <figure key={c.text}>
              <figcaption className="cap">{c.when}</figcaption>
              <blockquote>
                {c.said && <i>{c.said}</i>}
                {fr(c.text)}
              </blockquote>
              {c.from && (
                <small>
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noopener">
                      {fr(c.from)}
                    </a>
                  ) : (
                    fr(c.from)
                  )}
                </small>
              )}
            </figure>
          ))}
        </div>
      </section>

      <section className="sec" aria-labelledby="budgetT">
        <div className="sec-head">
          <h2 id="budgetT">Selon votre budget</h2>
        </div>
        <Budget />
        <p className="small">La livraison est offerte en Europe, dans tous les cas.</p>
      </section>

      <section className="sec tight" aria-labelledby="questionsT">
        <div className="sec-head">
          <h2 id="questionsT">Questions</h2>
        </div>
        <Faq items={questions.map(([q, a]) => [fr(q), fr(a)])} />
      </section>

      <nav className="others" aria-labelledby="autresT">
        <h2 id="autresT">Vous pensez à quelqu’un d’autre&nbsp;?</h2>
        <p className="page-links">
          {others.map((i) => (
            <Link className="lnk" key={i.id} href={`/idees-cadeaux/${i.id}`}>
              {i.tab}
            </Link>
          ))}
        </p>
      </nav>
    </div>
  )
}
