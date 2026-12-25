import Image from '@/components/Img'
import Link from 'next/link'
import Faq from '@/components/Faq'
import PosterCard from '@/components/affiches/PosterCard'
import MurRamadan from '@/components/ramadan/MurRamadan'
import Compte from '@/components/ramadan/Compte'
import Feuille from '@/components/ramadan/Feuille'
import { getAffiche } from '@/data/affiches'
import { CALENDAR } from '@/data/calendrier'
import { monthMoment, untilLine } from '@/data/moments'
import { fichiers, joursDe, minutes, NOM_METHODE, RAMADAN, villePath } from '@/data/ramadan'
import { cap, MOSQUEES, MOSQUEES_LUES, VILLES } from '@/data/ramadan-villes'
import { parisDay } from '@/lib/dates'
import { fr } from '@/lib/format'
import { pageMeta, trail } from '@/lib/seo'

export const metadata = pageMeta({
  title: `Ramadan ${RAMADAN.year} : date, horaires et calendrier par ville`,
  absoluteTitle: true,
  description: `Le Ramadan ${RAMADAN.year} commence le lundi 8 février et l’Aïd el-Fitr est le mardi 9 mars. Imsak, Fajr et iftar dans ${VILLES.length} villes, avec un calendrier gratuit à imprimer.`,
  path: RAMADAN.path,
  image: { url: fichiers('paris', 16).partage, width: 1200, height: 630, alt: `Calendrier du Ramadan ${RAMADAN.year}, avec la forme de la lune chaque soir` },
})

/** Le jour, ce qui se passe, et la page qui en parle */
const DATES: [string, string, string?][] = [
  ['Dimanche 7 février', 'Première nuit, et première prière de tarawih après l’Isha'],
  ['Lundi 8 février', 'Premier jour de jeûne'],
  ['Samedi 27 février', 'Au soir commencent les dix dernières nuits', '/nuit-du-destin'],
  ['Vendredi 5 mars', 'Au soir, la 27e nuit'],
  ['Lundi 8 mars', 'Dernier jour de jeûne'],
  ['Mardi 9 mars', 'Aïd el-Fitr', '/aid-moubarak'],
]

const POSTERS = ['ramadan', 'ahlan-wa-sahlan', 'nour', 'alhamdulillah', 'ayat-al-kursi', 'trio-nour-rahma-sabr']

/** La ville où l'iftar du premier soir arrive le plus tôt, et celle où il arrive le plus tard */
const parHeure = VILLES.map((v) => ({ nom: v.nom, iftar: joursDe(v)[0].iftar })).sort((a, b) => minutes(a.iftar) - minutes(b.iftar))
const [tot, tard] = [parHeure[0], parHeure[parHeure.length - 1]]

const QUESTIONS: [string, string | string[]][] = [
  ['Quelle est la date du Ramadan 2027 ?', 'Le Ramadan 2027 commence le lundi 8 février, d’après l’annonce du CFCM. La première nuit est donc celle du dimanche 7 février.'],
  ['Combien de jours dure le Ramadan 2027 ?', 'Vingt-neuf jours, selon le CFCM : du 8 février au 8 mars. Un mois du calendrier musulman dure 29 ou 30 jours.'],
  ['Quand est l’Aïd el-Fitr 2027 ?', 'Mardi 9 mars 2027, d’après le CFCM. C’est un jour d’école.'],
  [
    'Quand est la nuit du destin en 2027 ?',
    'Personne ne connaît sa date. Un hadith dit de la chercher dans les nuits impaires des dix dernières nuits du mois (Boukhari, 2017). Beaucoup de mosquées veillent surtout la 27e : en 2027, c’est la nuit du vendredi 5 au samedi 6 mars.',
  ],
  [
    'Toutes les mosquées commencent-elles le même jour ?',
    'Pas toujours. En 2026, la Grande Mosquée de Paris a commencé le 18 février, le CFCM le 19. Pour 2027, elle doit encore confirmer la date, à la nuit du doute, début février. Les heures de nos feuilles restent justes : elles dépendent du jour de l’année.',
  ],
  ['Pourquoi la date change-t-elle chaque année ?', 'Le calendrier musulman suit la lune. Son année compte 354 ou 355 jours : le Ramadan arrive donc dix à douze jours plus tôt chaque année.'],
  [
    'Pourquoi deux villes n’ont-elles pas les mêmes heures ?',
    `Le soleil se couche plus tôt à l’est qu’à l’ouest. Le 8 février, l’iftar est à ${tot.iftar} à ${tot.nom} et à ${tard.iftar} à ${tard.nom} : ${minutes(tard.iftar) - minutes(tot.iftar)} minutes d’écart, le même soir.`,
  ],
]

export default function RamadanPage() {
  const order = monthMoment(parisDay(Date.now()), true)
  const names = [...VILLES].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
  return (
    <div className="wrap page guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trail({ name: `Ramadan ${RAMADAN.year}`, path: RAMADAN.path })) }} />
      <div className="guide-top avec-mur">
        <div className="guide-txt">
          <h1>{fr(`Ramadan ${RAMADAN.year} : la date, et les horaires de votre ville`)}</h1>
          <p className="sub">{fr('Du lundi 8 février au lundi 8 mars. L’Aïd el-Fitr est le mardi 9 mars.')}</p>
          <Compte />
          <h2 className="pick" id="villesT">
            Choisissez votre ville
          </h2>
          <ul className="villes two" aria-labelledby="villesT">
            {names.map((v) => (
              <li key={v.slug}>
                <Link href={villePath(v)}>{v.nom}</Link>
              </li>
            ))}
          </ul>
          <p className="small">{fr('Votre ville n’y est pas ? À moins de 15 km de l’une d’elles, les heures sont les mêmes, à une minute près.')}</p>
        </div>
        <div className="guide-fig">
          <Link href={villePath({ slug: 'paris' })} aria-label="Le calendrier de Paris">
            <Feuille slug="paris" m={16} alt={`Le calendrier du Ramadan ${RAMADAN.year} : une lune par soir, avec l’Imsak, le Fajr et l’iftar`} />
          </Link>
          <p className="small center">La feuille de Paris. Chaque ville a la sienne, gratuite.</p>
        </div>
        <MurRamadan />
      </div>

      <section className="sec" aria-labelledby="datesT">
        <div className="sec-head">
          <h2 id="datesT">Les dates du Ramadan 2027</h2>
        </div>
        <div className="dl wide">
          {DATES.map(([d, t, href]) => (
            <p key={d}>
              <b>
                {fr(d)}
                <span className="sr"> : </span>
              </b>{' '}
              {href ? <Link href={href}>{fr(t)}</Link> : fr(t)}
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

      <section className="sec" aria-labelledby="iftarT">
        <div className="sec-head">
          <h2 id="iftarT">L’heure de l’iftar, ville par ville</h2>
        </div>
        <p className="sub sec-sub">Du premier au dernier soir, l’iftar recule de trois quarts d’heure environ.</p>
        <table className="hor cities">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr">Ville</span>
              </th>
              <th scope="col">8 février</th>
              <th scope="col">22 février</th>
              <th scope="col">8 mars</th>
            </tr>
          </thead>
          <tbody>
            {names.map((v) => {
              const j = joursDe(v)
              return (
                <tr key={v.slug}>
                  <th scope="row">
                    <Link href={villePath(v)}>{v.nom}</Link>
                  </th>
                  <td>{j[0].iftar}</td>
                  <td>{j[14].iftar}</td>
                  <td>{j[28].iftar}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>

      <section className="sec" aria-labelledby="maisonT">
        <div className="sec-head">
          <h2 id="maisonT">Préparer la maison</h2>
          <Link className="lnk" href="/affiches">
            Tout voir
          </Link>
        </div>
        <p className="sub sec-sub">
          {fr('Nous dessinons des affiches en calligraphie arabe, vendues sans cadre.')}
          {order && fr(` ${untilLine(order, true)}`)}
        </p>
        <div className="hscroll by3">
          {POSTERS.flatMap((s) => getAffiche(s) ?? []).map((p) => (
            <PosterCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="sec cal-band" aria-labelledby="enfantsT">
        <Link className="cal-img" href={CALENDAR.path} tabIndex={-1} aria-hidden="true">
          <Image src={CALENDAR.colored} alt="" width={CALENDAR.width} height={CALENDAR.height} sizes="(max-width: 899px) 60vw, 300px" />
        </Link>
        <div className="room-txt">
          <h2 id="enfantsT">Et un calendrier à colorier pour les enfants</h2>
          <p>Une ville, une fenêtre par soir. Quand tout est allumé, c’est l’Aïd. Gratuit aussi, en A4 et en A3.</p>
          <Link className="btn ghost" href={CALENDAR.path}>
            Voir le calendrier des enfants
          </Link>
        </div>
      </section>

      <section className="sec" aria-labelledby="fajr">
        <div className="sec-head">
          <h2 id="fajr">Pourquoi le Fajr change d’une mosquée à l’autre</h2>
        </div>
        <div className="sub sec-sub">
          <p>
            {fr(
              'Le Fajr commence avec la première lueur, quand le Soleil est encore loin sous l’horizon. La France n’a pas de règle unique : selon la mosquée, on compte 18, 15 ou 12 degrés. Entre 18 et 12 degrés, il y a environ une demi-heure.',
            )}
          </p>
          <p>{fr(`Nous avons relevé les heures publiées par ${MOSQUEES_LUES} mosquées. Voici la feuille qui s’en approche le plus.`)}</p>
        </div>
        <table className="hor cities mosq">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr">Mosquée</span>
              </th>
              <th scope="col">Fajr, 8 février</th>
              <th scope="col">Feuille</th>
            </tr>
          </thead>
          <tbody>
            {names.flatMap((v) =>
              (MOSQUEES[v.slug] ?? []).map((x) => (
                <tr key={x.nom + v.slug}>
                  <th scope="row">
                    <Link href={villePath(v)}>{v.nom}</Link>
                    <span>{fr(cap(x.nom))}</span>
                  </th>
                  <td>{x.fajr ?? ''}</td>
                  <td>{x.feuille === 16 ? 'Paris' : NOM_METHODE[x.feuille]}</td>
                </tr>
              )),
            )}
          </tbody>
        </table>
        <p className="small">
          Relevé le 24 décembre 2026, sur les sites des mosquées et sur l’annuaire{' '}
          <a href="https://www.mosquee-proche.com/" target="_blank" rel="noopener">
            Mosquée Proche
          </a>
          {fr('. Une mosquée peut changer ses heures : la sienne passe avant la nôtre.')}
        </p>
      </section>

      <section className="sec tight" aria-labelledby="questionsT">
        <div className="sec-head">
          <h2 id="questionsT">Questions</h2>
        </div>
        <Faq items={QUESTIONS.map(([q, a]) => [fr(q), Array.isArray(a) ? a.map(fr) : fr(a)])} />
        <p className="page-links">
          <Link className="lnk" href="/nuit-du-destin">
            La nuit du destin, heure par heure
          </Link>
          <Link className="lnk" href="/aid-moubarak">
            Aïd moubarak : quoi répondre, et des cartes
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
