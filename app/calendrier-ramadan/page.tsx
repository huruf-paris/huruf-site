import Image from '@/components/Img'
import Link from 'next/link'
import Faq from '@/components/Faq'
import Icon from '@/components/Icon'
import ShareButton from '@/components/ShareButton'
import PosterCard from '@/components/affiches/PosterCard'
import MurRamadan from '@/components/ramadan/MurRamadan'
import { getAffiche } from '@/data/affiches'
import { CALENDAR, THIRTY } from '@/data/calendrier'
import { fr } from '@/lib/format'
import { pageMeta, trail } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Calendrier Ramadan 2027 enfant à imprimer, gratuit',
  description:
    'Calendrier du Ramadan 2027 à colorier : une ville, une fenêtre par soir, et 30 petites choses à faire. PDF gratuit en A4 et A3, sans inscription.',
  path: CALENDAR.path,
  image: { url: CALENDAR.share, width: 1200, height: 630, alt: 'La ville du calendrier du Ramadan 2027, à moitié coloriée' },
})

/** Les affiches des cinq mots du calendrier, et celles qui vont avec */
const WORDS = ['nour', 'sabr', 'hubb', 'ramadan', 'rahma', 'chukr', 'trio-nour-rahma-sabr', 'trio-chukr-hubb-tawakkul']

const QUESTIONS: [string, string][] = [
  ['À partir de quel âge ?', 'Vers 3 ans avec un adulte, et tout seul vers 6 ans. En A3, les fenêtres sont plus grandes : c’est mieux pour les petites mains.'],
  [
    'C’est vraiment gratuit ?',
    'Oui. Le fichier s’ouvre tout de suite, nous ne demandons ni compte ni e-mail. Nous vendons des affiches et des tableaux de calligraphie arabe ; ce calendrier est un cadeau.',
  ],
  [
    'Puis-je l’imprimer pour une classe, une association, une mosquée ?',
    'Oui, autant de fois que vous voulez, et le donner autour de vous. Merci de ne pas le vendre et de ne pas le modifier.',
  ],
  [
    'Pourquoi une trentième fenêtre « peut-être » ?',
    'Un mois du calendrier musulman dure 29 ou 30 jours. Pour 2027, le CFCM annonce 29 jours. La trentième fenêtre sert si votre famille jeûne un jour de plus.',
  ],
  [
    'Nous ne commençons pas le 8 février, que faire ?',
    'Prenez la feuille sans les dates : les fenêtres y sont numérotées de 1 à 30. Vous commencez quand votre famille commence, et elle resservira les autres années.',
  ],
  ['Je n’ai pas d’imprimante.', 'Un magasin de photocopies l’imprime depuis le fichier de votre téléphone. Demandez du A3 : la ville est deux fois plus grande.'],
]

export default function CalendarPage() {
  const words = WORDS.flatMap((slug) => getAffiche(slug) ?? [])
  const size = { width: CALENDAR.width, height: CALENDAR.height }
  return (
    <div className="wrap page guide">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(trail({ name: 'Calendrier du Ramadan', path: CALENDAR.path })) }}
      />
      <div className="guide-top avec-mur">
        <div className="guide-txt">
          <h1>{fr('Calendrier Ramadan 2027 pour enfants, gratuit à imprimer')}</h1>
          <p className="sub">Une ville à colorier, une fenêtre par soir. Quand tout est allumé, c’est l’Aïd.</p>
          <a className="btn block" href={CALENDAR.a4} target="_blank" rel="noopener" data-calendrier="a4">
            <Icon name="down" />
            Télécharger le calendrier
          </a>
          <p className="small">
            PDF gratuit, deux pages A4, sans compte ni e-mail. Aussi{' '}
            <a href={CALENDAR.a3} target="_blank" rel="noopener" data-calendrier="a3">
              en grand, A3
            </a>
            , et{' '}
            <a href={CALENDAR.undated} target="_blank" rel="noopener" data-calendrier="sans-dates">
              sans les dates
            </a>
            .
          </p>
        </div>
        <div className="guide-fig">
          <Image
            className="sheet"
            src={CALENDAR.colored}
            alt="Le calendrier du Ramadan 2027 colorié : une ville la nuit, trente fenêtres numérotées, les premières déjà allumées"
            {...size}
            sizes="(max-width: 899px) 92vw, 500px"
            priority
          />
          <ShareButton path={CALENDAR.path} text="Un calendrier du Ramadan 2027 à colorier, gratuit :">
            Envoyer à un proche
          </ShareButton>
        </div>
        <MurRamadan />
      </div>

      <section className="sec" aria-labelledby="feuillesT">
        <div className="sec-head">
          <h2 id="feuillesT">Les deux feuilles</h2>
        </div>
        <p className="sub sec-sub">
          {fr('Un calendrier du Ramadan 2027 à colorier avec les enfants : 30 fenêtres à allumer, une par soir, et 30 petites choses à faire à la maison.')}
        </p>
        <div className="sheets">
          <figure>
            <Image
              className="sheet"
              src={CALENDAR.blank}
              alt="La feuille à colorier : la même ville en noir et blanc, avec la date sous chaque numéro"
              {...size}
              sizes="(max-width: 899px) 78vw, 440px"
            />
            <figcaption>
              <b>La ville à colorier</b>{' '}
              {fr('Chaque fenêtre porte son numéro et sa date, du 8 février au 8 mars. Une ligne attend le prénom.')}
            </figcaption>
          </figure>
          <figure>
            <Image
              className="sheet"
              src={CALENDAR.list}
              alt="La deuxième feuille : trente petites choses à faire, une par jour"
              {...size}
              sizes="(max-width: 899px) 78vw, 440px"
            />
            <figcaption>
              <b>Trente petites choses à faire</b>{' '}
              Une par jour, à la maison, sans rien acheter. Chacune a sa petite fenêtre à colorier.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="sec" aria-labelledby="commentT">
        <div className="sec-head">
          <h2 id="commentT">Comment faire</h2>
        </div>
        <ol className="how">
          <li>
            <b>Imprimez.</b> {fr('Du papier ordinaire suffit. Dans la fenêtre d’impression, choisissez « Ajuster à la page ».')}
          </li>
          <li>
            <b>Accrochez.</b> À hauteur d’enfant, avec une boîte de crayons tout près.
          </li>
          <li>
            <b>Coloriez une fenêtre par soir.</b> Après le coucher du soleil, pendant que la table se prépare.
          </li>
        </ol>
      </section>

      <section className="sec" aria-labelledby="datesT">
        <div className="sec-head">
          <h2 id="datesT">Les dates du Ramadan 2027</h2>
        </div>
        <div className="dl">
          <p>
            <span>Premier jour<span className="sr"> : </span></span>{' '}
            <b>{fr('Lundi 8 février 2027')}</b>
          </p>
          <p>
            <span>Dernier jour<span className="sr"> : </span></span>{' '}
            <b>{fr('Lundi 8 mars 2027')}</b>
          </p>
          <p>
            <span>Aïd el-Fitr<span className="sr"> : </span></span>{' '}
            <b>{fr('Mardi 9 mars 2027')}</b>
          </p>
        </div>
        <p className="small">
          {fr('Dates annoncées par le CFCM le 16 décembre 2026 : ')}
          <a
            href="https://www.saphirnews.com/Ramadan-2027-le-CFCM-annonce-les-dates-du-debut-du-mois-de-jeune-et-de-l-Aid-el-Fitr_a31419.html"
            target="_blank"
            rel="noopener"
          >
            lire l’annonce
          </a>
          . Votre mosquée peut commencer un autre jour.
        </p>
        <p className="page-links">
          <Link className="lnk" href="/ramadan">
            {fr('Pour les grands : l’heure du Fajr et de l’iftar dans votre ville')}
          </Link>
        </p>
      </section>

      <section className="sec" aria-labelledby="trenteT">
        <div className="sec-head">
          <h2 id="trenteT">Trente activités pour le Ramadan avec les enfants</h2>
        </div>
        <p className="sub sec-sub">C’est le texte de la deuxième feuille, à lire avant d’imprimer.</p>
        <ol className="thirty">
          {THIRTY.map((t) => (
            <li key={t}>{fr(t)}</li>
          ))}
        </ol>
        <p className="also">
          {fr('Un livre pour le jour 21, avec un tout-petit : ')}
          <a href="https://miniqalam.fr/produit/cherche-et-trouve-arche-de-nouh/" target="_blank" rel="noopener">
            {fr('« Sakînah à la découverte de l’Arche de Noûh »')}
          </a>
          {'. C’est un cherche et trouve tout-carton, dès 1 an, de la boutique Mini\u00a0Qalam.'}
        </p>
      </section>

      <section className="sec" aria-labelledby="motsT">
        <div className="sec-head">
          <h2 id="motsT">Les mots du calendrier, au mur</h2>
          <Link className="lnk" href="/affiches">
            Tout voir
          </Link>
        </div>
        <p className="sub sec-sub">
          {fr('Cinq jours apprennent un mot arabe : Sabr, Chukr, Rahma, Nour et Hubb. Nous les dessinons aussi en affiches, sans cadre, pour une chambre ou un salon.')}
        </p>
        <div className="hscroll">
          {words.map((p) => (
            <PosterCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="sec tight" aria-labelledby="questionsT">
        <div className="sec-head">
          <h2 id="questionsT">Questions</h2>
        </div>
        <Faq items={QUESTIONS.map(([q, a]) => [fr(q), fr(a)])} />
        <p className="page-links">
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
