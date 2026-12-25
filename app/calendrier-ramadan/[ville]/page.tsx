import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Faq from '@/components/Faq'
import PosterCard from '@/components/affiches/PosterCard'
import MurRamadan from '@/components/ramadan/MurRamadan'
import Horaires from '@/components/ramadan/Horaires'
import { getAffiche } from '@/data/affiches'
import { CALENDAR } from '@/data/calendrier'
import { nuitsDe, serre } from '@/data/destin'
import { monthMoment, untilLine } from '@/data/moments'
import { deVille, duree, fichiers, joursDe, minutes, RAMADAN, villePath } from '@/data/ramadan'
import { cap, comparer, depart, ecole, getVille, heuresDe, MOSQUEES, MOSQUEES_LUES, VILLES, type Ville } from '@/data/ramadan-villes'
import { parisDay } from '@/lib/dates'
import { fr } from '@/lib/format'
import { pageMeta, trail } from '@/lib/seo'

interface Props {
  params: Promise<{ ville: string }>
}

export const dynamicParams = false
export const generateStaticParams = () => VILLES.map((v) => ({ ville: v.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = getVille((await params).ville)
  if (!v) return {}
  const [first] = joursDe(v)
  const title = `Calendrier Ramadan ${RAMADAN.year} ${v.nom} : horaires et PDF`
  return pageMeta({
    title: title.length < 49 ? `${title} gratuit` : title,
    absoluteTitle: true,
    description: `Ramadan ${RAMADAN.year} à ${v.nom} : Imsak, Fajr, iftar et prières, jour par jour. Premier iftar le 8 février à ${first.iftar}. Une belle feuille à imprimer, gratuite.`,
    path: villePath(v),
    image: { url: fichiers(v.slug, v.defaut).partage, width: 1200, height: 630, alt: `Calendrier du Ramadan ${RAMADAN.year} à ${v.nom}` },
  })
}

/** Les affiches montrées changent d'une ville à l'autre */
const SETS = [
  ['ramadan', 'ahlan-wa-sahlan', 'nour', 'alhamdulillah', 'ayat-al-kursi', 'trio-nour-rahma-sabr'],
  ['ramadan', 'doua', 'alhamdulillah-nuit', 'darna', 'makkah', 'trio-versets'],
  ['ramadan', 'ahlan-wa-sahlan', 'rahma', 'ayat-al-kursi', 'grenade', 'duo-kursi-hasbunallah'],
  ['ramadan', 'nour', 'chukr', 'alhamdulillah', 'ar-rahman', 'lot-verger'],
]

/** « 3 minutes plus tôt qu'à Paris », « à la même heure qu'à Paris » */
const versus = (d: number) => (d === 0 ? 'à la même heure qu’à Paris' : `${Math.abs(d)} minute${Math.abs(d) > 1 ? 's' : ''} plus ${d < 0 ? 'tôt' : 'tard'} qu’à Paris`)

const km = (a: Ville, b: Ville) => Math.hypot(a.lat - b.lat, (a.lon - b.lon) * Math.cos((a.lat * Math.PI) / 180)) * 111.2

export default async function CityPage({ params }: Props) {
  const v = getVille((await params).ville)
  if (!v) notFound()
  const path = villePath(v)
  const jours = joursDe(v)
  const first = jours[0]
  const last = jours[RAMADAN.days - 1]
  const paris = joursDe(getVille('paris')!)
  const [d1, d2] = [minutes(first.iftar) - minutes(paris[0].iftar), minutes(last.iftar) - minutes(paris[RAMADAN.days - 1].iftar)]
  const late = minutes(last.iftar) - minutes(first.iftar)
  const near = VILLES.filter((x) => x.slug !== v.slug).sort((a, b) => km(v, a) - km(v, b)).slice(0, 6)
  const posters = SETS[VILLES.indexOf(v) % SETS.length].flatMap((s) => getAffiche(s) ?? [])
  const order = monthMoment(parisDay(Date.now()), true)
  const mosquees = MOSQUEES[v.slug] ?? []
  const fajr = v.methodes.map((m) => joursDe(v, m)[0].fajr)
  const dix = v.defaut === 18 || v.defaut === 16

  const n27 = nuitsDe(serre(v)).find((x) => x.n === 27)!

  const facts: [string, string][] = [
    ['Premier jour', `Lundi 8 février. Imsak à ${first.imsak}, iftar à ${first.iftar}`],
    ['Dernier jour', `Lundi 8 mars. Imsak à ${last.imsak}, iftar à ${last.iftar}`],
    ['Durée du jeûne', `De ${duree(first.fajr, first.iftar)} le premier jour à ${duree(last.fajr, last.iftar)} le dernier, du Fajr à l’iftar`],
    ...(v.slug === 'paris' ? [] : [['Par rapport à Paris', d1 === d2 ? `L’iftar arrive ${versus(d1)}` : `L’iftar arrive ${versus(d1)} le premier jour, ${versus(d2)} le dernier`] as [string, string]]),
    ['École', ecole(v.slug)],
    ['27e nuit', `Le vendredi 5 mars, de ${n27.debut} à ${n27.fin}. Dernier tiers dès ${n27.tiers}`],
    ['Aïd el-Fitr', 'Mardi 9 mars, un jour d’école'],
  ]

  const around: [string, string[]][] = (
    [
      ['Les mêmes heures, à moins d’une minute près', v.pres],
      ['Une à deux minutes plus tôt', v.tot],
      ['Une à deux minutes plus tard', v.tard],
    ] as [string, string[]][]
  ).filter(([, x]) => x.length)

  const questions: [string, string | string[]][] = [
    [`À quelle heure est l’iftar à ${v.nom} ?`, `Le lundi 8 février 2027, à ${first.iftar}. Ensuite, une à deux minutes plus tard chaque soir. Le dernier jour, le lundi 8 mars, l’iftar est à ${last.iftar} : ${late} minutes de plus en un mois.`],
    [
      `À quelle heure est l’Imsak à ${v.nom} ?`,
      dix
        ? `Le lundi 8 février 2027, à ${first.imsak} : dix minutes avant le Fajr. C’est l’heure où l’on arrête de manger, à la fin du souhour.`
        : `Le lundi 8 février 2027, à ${first.imsak}. C’est l’heure où l’on arrête de manger, à la fin du souhour. Nous avons pris une heure prudente, celle d’un Soleil à 18 degrés : sur les ${MOSQUEES_LUES} mosquées que nous avons comparées, une seule commence plus tôt, à Metz.`,
    ],
    [
      'Pourquoi ma mosquée donne-t-elle une autre heure de Fajr ?',
      [
        'Le Fajr commence avec la première lumière, bien avant le lever du soleil. Les mosquées ne la placent pas toutes au même moment : certaines comptent un Soleil à 18 degrés sous l’horizon, d’autres à 15 ou à 12.',
        `À ${v.nom}, le premier jour, cela donne ${fajr.slice(0, -1).join(', ')} ou ${fajr[fajr.length - 1]}. Choisissez en haut de la page l’heure la plus proche de celle de votre mosquée : la feuille et le tableau suivent.`,
      ],
    ],
    ...(v.slug === 'paris'
      ? [
          [
            'Est-ce le calendrier de la Grande Mosquée de Paris ?',
            [
              'Non. Elle publie le sien elle-même : en 2026, c’était la veille du premier jour. Quand celui de 2027 sera sorti, c’est lui qui compte.',
              'En attendant, nous avons comparé nos calculs à son tableau de 2026 et à ses horaires de décembre. La feuille de Paris suit la même règle : Imsak dix minutes avant le Fajr, iftar trois minutes après le coucher du soleil.',
            ],
          ] as [string, string[]],
        ]
      : []),
    ['D’où viennent ces horaires ?', `Nous les calculons à partir de la position du Soleil, vue de la mairie ${deVille(v.nom)}. Comme la plupart des mosquées, nous ajoutons 3 minutes au coucher du soleil et 5 minutes au milieu du jour. Le Fajr est arrondi à la minute d’avant, l’iftar à la minute d’après.`],
    ['Et si notre mosquée commence un autre jour ?', 'Les dates viennent de l’annonce du CFCM. Les heures, elles, dépendent du jour de l’année : elles restent justes, même si vous commencez la veille ou le lendemain.'],
    [`Puis-je imprimer ce calendrier pour une mosquée, une école, un commerce à ${v.nom} ?`, 'Oui, autant de fois que vous voulez, et le donner autour de vous. Merci de ne pas le vendre et de ne pas le modifier.'],
  ]

  return (
    <div className="wrap page guide">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(trail({ name: `Ramadan ${RAMADAN.year}`, path: RAMADAN.path }, { name: v.nom, path })) }}
      />
      <Horaires ville={heuresDe(v)} path={path} depart={fr(depart(v))} mur={<MurRamadan />}>
        <h1>{fr(`Calendrier du Ramadan ${RAMADAN.year} à ${v.nom}`)}</h1>
        <p className="sub">{fr('Du lundi 8 février au lundi 8 mars. L’Aïd el-Fitr est le mardi 9 mars.')}</p>
      </Horaires>

      <section className="sec" aria-labelledby="chiffresT">
        <div className="sec-head">
          <h2 id="chiffresT">Le mois à {v.nom}</h2>
        </div>
        <div className="dl wide">
          {facts.map(([k, t]) => (
            <p key={k}>
              <span>
                {k}
                <span className="sr"> : </span>
              </span>{' '}
              {fr(t)}
            </p>
          ))}
        </div>
        <p className="small">
          Dates annoncées par le CFCM le 16 décembre 2026 :{' '}
          <a href={RAMADAN.source} target="_blank" rel="noopener">
            lire l’annonce
          </a>
          . Votre mosquée peut commencer un autre jour.
        </p>
      </section>

      <section className="sec" aria-labelledby="maisonT">
        <div className="sec-head">
          <h2 id="maisonT">Pour accueillir le mois à la maison</h2>
          <Link className="lnk" href="/affiches">
            Tout voir
          </Link>
        </div>
        <p className="sub sec-sub">
          {fr('Nous dessinons des affiches en calligraphie arabe, vendues sans cadre.')}
          {order && fr(` ${untilLine(order, true)}`)}
        </p>
        <div className="hscroll by3">
          {posters.map((p) => (
            <PosterCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {mosquees.length > 0 && (
        <section className="sec" aria-labelledby="mosqueesT">
          <div className="sec-head">
            <h2 id="mosqueesT">{fr(`Quel Fajr suivent les mosquées à ${v.nom} ?`)}</h2>
          </div>
          <div className="around">
            {mosquees.map((x) => (
              <div key={x.nom}>
                <h3>{fr(cap(x.nom))}</h3>
                <p>
                  {fr(`${comparer(v, x)} ${x.dit}`)}{' '}
                  <a href={x.lien} target="_blank" rel="noopener">
                    {x.lien.includes('mosquee-proche') ? 'Ses heures sur Mosquée Proche' : 'Son site'}
                  </a>
                  {x.site && (
                    <>
                      {' · '}
                      <a href={x.site} target="_blank" rel="noopener">
                        Son site
                      </a>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
          <p className="small">
            Relevé le 24 décembre 2026. Une mosquée peut changer ses heures&nbsp;: la sienne passe avant la nôtre.{' '}
            <Link href={`${RAMADAN.path}#fajr`}>Pourquoi les heures de Fajr changent d’une mosquée à l’autre</Link>
          </p>
        </section>
      )}

      <section className="sec" aria-labelledby="autourT">
        <div className="sec-head">
          <h2 id="autourT">Autour {deVille(v.nom)}</h2>
        </div>
        <p className="sub sec-sub">{fr(`Plus on va vers l’est, plus le soleil se couche tôt. Voici l’écart avec ${v.nom}, commune par commune.`)}</p>
        <div className="around">
          {around.map(([t, list]) => (
            <div key={t}>
              <h3>{fr(t)}</h3>
              <p>{list.join(', ')}.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec tight" aria-labelledby="questionsT">
        <div className="sec-head">
          <h2 id="questionsT">Questions</h2>
        </div>
        <Faq items={questions.map(([q, a]) => [fr(q), Array.isArray(a) ? a.map(fr) : fr(a)])} />
      </section>

      <section className="sec tight" aria-labelledby="villesT">
        <div className="sec-head">
          <h2 id="villesT">Les villes les plus proches</h2>
          <Link className="lnk" href={RAMADAN.path}>
            Toutes les villes
          </Link>
        </div>
        <ul className="villes">
          {near.map((x) => (
            <li key={x.slug}>
              <Link href={villePath(x)}>
                {x.nom} <span>iftar {joursDe(x)[0].iftar}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="page-links">
          <Link className="lnk" href={`/nuit-du-destin#${v.slug}`}>
            Les dernières nuits, heure par heure
          </Link>
          <Link className="lnk" href={CALENDAR.path}>
            Un calendrier à colorier pour les enfants
          </Link>
          <Link className="lnk" href="/decoration-ramadan">
            Décorer la maison pour le Ramadan
          </Link>
          <Link className="lnk" href="/idees-cadeaux/ramadan-aid">
            Trouver un cadeau pour l’Aïd
          </Link>
        </p>
      </section>
    </div>
  )
}
