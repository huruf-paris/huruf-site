import Image from '@/components/Img'
import Link from 'next/link'
import Faq from '@/components/Faq'
import ProductCard from '@/components/ProductCard'
import PosterCard from '@/components/affiches/PosterCard'
import Budget from '@/components/guide/Budget'
import { getAffiche, startPrice } from '@/data/affiches'
import { CALENDAR } from '@/data/calendrier'
import { lastOrderDay, monthMoment, untilLine } from '@/data/moments'
import { listedProducts } from '@/data/products'
import { dayText, parisDay } from '@/lib/dates'
import { eur, fr } from '@/lib/format'
import { pageMeta, trail } from '@/lib/seo'

const PATH = '/decoration-ramadan'
const HERO = getAffiche('ramadan')!

export const metadata = pageMeta({
  title: 'Déco Ramadan 2027 : des idées pour la maison',
  description:
    'Idées de déco pour le Ramadan 2027, pièce par pièce : salon, entrée, table de l’iftar, coin calme, chambre des enfants. Avec une ville à colorier, gratuite, à imprimer.',
  path: PATH,
  image: { url: HERO.cover, width: 1254, height: 1254, alt: 'Une affiche Ramadan au-dessus d’un meuble en bois, avec un bol de dattes' },
})

/** Pièce par pièce, le salon d'abord : ce qui change tout, ce qui ne coûte rien, puis les affiches qui y vont */
const ROOMS: { title: string; text: string; free: string; posters: string[] }[] = [
  {
    title: 'Le salon',
    text: 'Décorez un seul mur, celui que l’on voit depuis le canapé. Prenez grand : au-dessus d’un canapé, une affiche de 50 × 70 cm ou trois affiches côte à côte. Une petite affiche seule s’y perd. Dans un salon moderne, trente lunes sur un fond bleu-vert remplacent les guirlandes.',
    free: 'Enlevez pour un mois ce qui est déjà sur ce mur. Le vide autour fait la moitié de la décoration.',
    posters: ['ramadan', 'alhamdulillah', 'trio-nour-rahma-sabr', 'alhamdulillah-nuit'],
  },
  {
    title: 'L’entrée',
    text: 'C’est la porte que l’on pousse juste avant l’iftar, et la première chose que voient les invités. Une seule idée suffit : un mot d’accueil au mur, et rien sur le meuble en dessous, à part ce qu’il faut pour poser les clés.',
    free: 'Une petite lampe que l’on allume au coucher du soleil, un bol de dattes près de la porte.',
    posters: ['ahlan-wa-sahlan', 'darna'],
  },
  {
    title: 'La table et la cuisine',
    text: 'C’est la pièce où l’on passe le plus de temps ce mois-ci. La grenade, la figue, l’olive et le raisin sont nommés dans le Coran : ces affiches ont leur place dans une cuisine, ou face à la table.',
    free: 'Une nappe unie, les verres déjà posés, les dattes au milieu. La table est prête dix minutes avant l’heure.',
    posters: ['lot-verger', 'grenade', 'figue', 'olive'],
  },
  {
    title: 'Un coin calme',
    text: 'Pour lire ou pour prier, loin du passage et de la télévision. Une lampe, une étagère pour le Coran, rien par terre. Si vous accrochez un texte, mettez-le plutôt sur le côté : devant soi, il attire les yeux pendant la prière.',
    free: 'Une seule règle à la maison : dans ce coin, pas de téléphone.',
    posters: ['ayat-al-kursi', 'doua', 'nour', 'ar-rahman'],
  },
]

const FRAMED = ['trio-aquarelle', 'bismillah-dore', 'salam', 'allah-akbar-dore']

/** Un coin de la maison : le conseil, puis les affiches */
function Coin({ i }: { i: number }) {
  const r = ROOMS[i]
  return (
    <section className="sec room" aria-labelledby={`piece${i}`}>
      <div className="room-txt">
        <h2 id={`piece${i}`}>{fr(r.title)}</h2>
        <p>{fr(r.text)}</p>
        <p className="free">
          <b>Sans rien acheter.</b> {fr(r.free)}
        </p>
      </div>
      <div className={r.posters.length > 2 ? 'hscroll' : 'grid'}>
        {r.posters
          .flatMap((slug) => getAffiche(slug) ?? [])
          .map((p) => (
            <PosterCard key={p.id} product={p} />
          ))}
      </div>
    </section>
  )
}

export default function DecorationPage() {
  const day = parisDay(Date.now())
  // Les deux dates de commande, pour le premier soir puis pour l'Aïd, à leur place dans le mois
  const [poster, framedUntil] = [monthMoment(day, true), monthMoment(day)]
  const before = { ramadan: 'l’avoir au mur le premier soir', aid: 'l’avoir pour l’Aïd' }
  const dates = (
    [
      ...(poster ? [[lastOrderDay(poster, true), `Dernier jour pour commander une affiche sans cadre et ${before[poster.id as 'ramadan' | 'aid']}, en France`]] : []),
      ...(framedUntil ? [[lastOrderDay(framedUntil), `Dernier jour pour commander un tableau déjà encadré et ${before[framedUntil.id as 'ramadan' | 'aid']}`]] : []),
      ['2027-02-08', 'Premier jour du Ramadan 2027, selon le CFCM'],
      ['2027-03-09', 'Aïd el-Fitr, selon le CFCM'],
    ] as [string, string][]
  )
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([d, t]) => [dayText(d), t])
  const questions: [string, string][] = [
    ['Quand commence le Ramadan 2027 ?', 'Lundi 8 février 2027, selon le CFCM. L’Aïd el-Fitr est annoncé pour le mardi 9 mars. Votre mosquée peut commencer un autre jour.'],
    ['Où ne faut-il pas accrocher un verset ?', 'On évite les toilettes et la salle de bains. Ailleurs, on le place en hauteur, dans un endroit propre.'],
    [
      'Comment accrocher une affiche sans percer ?',
      'Dans un cadre léger, avec des languettes adhésives. Le poids qu’elles supportent est écrit sur le paquet : pesez le cadre avant. Nos affiches sont vendues sans cadre, dans des tailles courantes en magasin.',
    ],
    [
      'Que faire de l’affiche Ramadan après l’Aïd ?',
      'Gardez le cadre et changez l’affiche. Rangez Ramadan à plat, sous un lit ou derrière une armoire : elle ressort l’année suivante.',
    ],
  ]
  const framed = FRAMED.flatMap((id) => listedProducts().find((p) => p.id === id) ?? [])

  return (
    <div className="wrap page guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trail({ name: 'Décoration Ramadan', path: PATH })) }} />
      <div className="guide-top">
        <div className="guide-txt">
          <h1>Décoration Ramadan 2027</h1>
          <p className="sub">Cinq coins de la maison, des idées gratuites, et des mots qui restent au mur après l’Aïd.</p>
          <div className="guide-intro">
            <p>{fr('Le soir du premier iftar, on se dépêche : la soupe, les dattes, la table. La maison, on voulait la décorer, et puis le mois est passé.')}</p>
            <p>{fr('Un coin par week-end en janvier, et tout est prêt le 8 février.')}</p>
          </div>
        </div>
        <div>
          <div className="guide-fig sq">
            <Image src={HERO.cover} alt="L’affiche Ramadan encadrée au-dessus d’un meuble en bois, avec un bol de dattes" fill sizes="(max-width: 899px) 100vw, 560px" priority />
          </div>
          <p className="small">
            Sur la photo : <Link href={`/affiches/${HERO.slug}`}>{HERO.name}</Link>, une affiche vendue sans cadre, dès {eur(startPrice(HERO))}.
            {poster && ` ${fr(untilLine(poster, true))}`}
          </p>
        </div>
      </div>

      <Coin i={0} />

      <section className="sec" aria-labelledby="datesT">
        <div className="sec-head">
          <h2 id="datesT">Les dates à noter</h2>
        </div>
        <div className="dl">
          {dates.map(([d, t]) => (
            <p key={d + t}>
              <b>
                {fr(d)}
                <span className="sr"> : </span>
              </b>{' '}
              {fr(t)}
            </p>
          ))}
        </div>
      </section>

      {ROOMS.slice(1).map((r, i) => (
        <Coin key={r.title} i={i + 1} />
      ))}

      <section className="sec cal-band" aria-labelledby="enfantsT">
        <Link className="cal-img" href={CALENDAR.path} tabIndex={-1} aria-hidden="true">
          <Image src={CALENDAR.colored} alt="" width={CALENDAR.width} height={CALENDAR.height} sizes="(max-width: 899px) 62vw, 360px" />
        </Link>
        <div className="room-txt">
          <h2 id="enfantsT">La chambre des enfants</h2>
          <p>{fr('Ils ne jeûnent pas encore, mais ils veulent compter les jours. Nous avons dessiné un calendrier à colorier : une ville, une fenêtre par soir, et trente petites choses à faire.')}</p>
          <p>{fr('C’est une déco à imprimer, gratuite : une fois au mur, elle change tous les soirs.')}</p>
          <Link className="btn" href={CALENDAR.path}>
            Voir le calendrier gratuit
          </Link>
        </div>
      </section>

      <section className="sec" aria-labelledby="cadreT">
        <div className="sec-head">
          <h2 id="cadreT">Déjà encadré</h2>
          <Link className="lnk" href="/boutique">
            Tout voir
          </Link>
        </div>
        <p className="sub sec-sub">{fr('Pour ouvrir le colis et accrocher : des tableaux islamiques de 30 × 40 cm, livrés dans leur cadre en bois.')}</p>
        <div className="hscroll">
          {framed.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="sec" aria-labelledby="budgetT">
        <div className="sec-head">
          <h2 id="budgetT">Selon votre budget</h2>
        </div>
        <Budget free />
        <p className="small">La livraison est offerte en Europe, dans tous les cas.</p>
      </section>

      <section className="sec tight" aria-labelledby="questionsT">
        <div className="sec-head">
          <h2 id="questionsT">Questions</h2>
        </div>
        <Faq items={questions.map(([q, a]) => [fr(q), fr(a)])} />
        <p className="page-links">
          <Link className="lnk" href="/ramadan">
            Les horaires du Ramadan dans votre ville
          </Link>
          <Link className="lnk" href="/idees-cadeaux/ramadan-aid">
            Trouver un cadeau pour l’Aïd
          </Link>
          <Link className="lnk" href="/tableau-salon">
            Un tableau pour le salon
          </Link>
          <Link className="lnk" href="/affiches">
            Toutes les affiches sans cadre
          </Link>
        </p>
      </section>
    </div>
  )
}
