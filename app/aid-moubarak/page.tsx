import Link from 'next/link'
import Away from '@/components/Away'
import Faq from '@/components/Faq'
import PosterCard from '@/components/affiches/PosterCard'
import AuMur from '@/components/guide/AuMur'
import Envoyer, { Copier } from '@/components/guide/Envoyer'
import { getAffiche } from '@/data/affiches'
import { openMoments, untilLine } from '@/data/moments'
import { RAMADAN } from '@/data/ramadan'
import { parisDay } from '@/lib/dates'
import { fr } from '@/lib/format'
import { pageMeta, trail } from '@/lib/seo'

const PATH = '/aid-moubarak'
const IMG = '/images/aid-moubarak/carte-aid-moubarak'
const CARTE = '/telechargements/carte-aid-moubarak'
const PDF = '/telechargements/cartes-aid-moubarak.pdf'

export const metadata = pageMeta({
  title: 'Aïd moubarak : sens, réponse, messages et cartes',
  absoluteTitle: true,
  description:
    'Aïd moubarak veut dire « fête bénie ». Ce qu’on répond, comment l’écrire en arabe, des messages à copier, et quatre cartes gratuites à envoyer ou à imprimer.',
  path: PATH,
  image: { url: '/images/aid-moubarak/partage.jpg', width: 1200, height: 630, alt: 'Trois cartes Aïd moubarak en calligraphie arabe : le soleil, la mosaïque, le croissant' },
})

const AID = 'عيد مبارك'

/** Dessinées par nous : voir calligraphie/cartes/aid.py. Chacune reprend l'esprit d'une affiche en vente */
const CARTES = [
  { id: 'soleil', nom: 'Le soleil', slug: 'nour', affiche: 'Nour', alt: 'Carte Aïd moubarak : le mot en arabe, bleu nuit, devant un grand soleil jaune' },
  { id: 'mosaique', nom: 'La mosaïque', slug: 'alhamdulillah', affiche: 'Alhamdulillah', alt: 'Carte Aïd moubarak : le mot en arabe en petites pierres bleues, dans une bordure d’étoiles' },
  { id: 'nuit', nom: 'Le croissant', slug: 'ramadan', affiche: 'Ramadan', alt: 'Carte Aïd moubarak : un croissant très fin sur un ciel de nuit, et le mot en arabe dessous' },
  { id: 'tissus', nom: 'Les tissus', slug: 'ahlan-wa-sahlan', affiche: 'Ahlan wa sahlan', alt: 'Carte Aïd moubarak : le mot en arabe sur de vieux tissus de couleurs' },
]

const MESSAGES: [string, string][] = [
  ['Pour la famille', 'Aïd moubarak à toute la famille. Qu’Allah accepte vos jeûnes et vos prières. On vous embrasse fort.'],
  ['Pour votre maman', 'Aïd moubarak maman. Merci pour tous les iftars de ce mois. J’arrive, et j’apporte les gâteaux.'],
  ['Pour les amis', 'Aïd moubarak ! Un mois qu’on se dit « après le Ramadan ». Alors, on se voit quand ?'],
  ['Pour un collègue', 'Aïd moubarak à toi et à ta famille. Profite bien de ta journée.'],
  ['Pour les voisins', 'Aïd moubarak de la part de vos voisins du 3e. On vous a mis une assiette de côté.'],
  ['Pour quelqu’un qui est loin', 'Aïd moubarak. Ta place est à table, même cette année. On t’appelle après la prière.'],
  ['Après un deuil', 'Aïd moubarak. Je sais que cette fête est différente cette année. Je pense à toi, et à la place vide. Je passe te voir.'],
  ['Pour des clients', 'Aïd moubarak à vous et à vos proches. Merci pour votre confiance.'],
]

const FORMULES: [string, string, string][] = [
  ['Aïd moubarak', AID, 'Fête bénie. On vous comprendra partout.'],
  ['Aïd saïd', 'عيد سعيد', 'Fête heureuse. Se dit beaucoup au Moyen-Orient.'],
  ['Aïd moubarak saïd', 'عيد مبارك سعيد', 'Les deux ensemble : une fête bénie et heureuse.'],
  ['Aïd mabrouk', 'عيد مبروك', 'Le même souhait, comme on le dit au Maghreb.'],
  ['Koull ‘am wa antoum bi-khayr', 'كل عام وأنتم بخير', 'Que chaque année vous trouve en bonne santé.'],
  ['Saha aïdek, saha aïdkoum', '', 'En Algérie : à une personne, puis à plusieurs.'],
  ['Bayramınız mübarek olsun', '', 'En turc : que votre fête soit bénie.'],
]

const POSTERS = ['alhamdulillah', 'hubb', 'nour', 'chukr', 'darna', 'rahma']

const QUESTIONS: [string, string][] = [
  [
    'Que veut dire « Aïd moubarak », mot à mot ?',
    'Aïd veut dire fête : le mot vient de l’idée de revenir, comme une fête revient chaque année. Moubarak veut dire béni. Aïd moubarak, c’est donc une fête bénie.',
  ],
  ['Peut-on le dire quand on n’est pas musulman ?', 'Oui, et ça fait plaisir. « Bonne fête de l’Aïd » marche aussi très bien.'],
  ['Aïd moubarak ou Eid mubarak ?', 'Ce sont les mêmes mots. « Eid mubarak » est l’écriture anglaise. En français, on lit aussi Aid moubarak ou Aïd mubarak.'],
  [
    `Quand le souhaite-t-on en ${RAMADAN.year} ?`,
    'Le jour de la fête, surtout en sortant de la prière du matin. En 2027, l’Aïd el-Fitr est le mardi 9 mars, selon le CFCM. On se dit les mêmes mots à l’Aïd el-Adha, la grande fête, un peu plus de deux mois après.',
  ],
  ['Comment écrire « Aïd moubarak » en arabe ?', 'En deux mots, de droite à gauche. Ils sont en grand en haut de cette page, et le premier des messages les copie pour vous.'],
  [
    'Puis-je imprimer les cartes pour une classe ou une mosquée ?',
    'Oui, autant que vous voulez, et les donner autour de vous. Merci de ne pas les vendre et de ne rien y changer. Une carte fait 9,4 × 13,3 cm : elle entre dans une enveloppe C6.',
  ],
]

export default function AidMoubarakPage() {
  const [order] = openMoments(['aid'], parisDay(Date.now()), true)
  return (
    <div className="wrap page guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trail({ name: 'Aïd moubarak', path: PATH })) }} />
      <div className="guide-top kursi-top avec-mur">
        <div className="guide-txt">
          <h1>Aïd moubarak</h1>
          <p className="sub">{fr('« Fête bénie », en arabe. C’est ce qu’on se souhaite le jour de l’Aïd.')}</p>
          <p className="ar souhait" lang="ar" dir="rtl">
            {AID}
          </p>
          <p className="invoc-fr">{fr('On vous le dit ? Répondez :')}</p>
          <p className="invoc-ph" lang="ar-Latn">
            Taqabbala Allahou minna wa minkoum
          </p>
          <p className="invoc-fr">Qu’Allah accepte de nous et de vous.</p>
        </div>
        <div className="guide-fig" id="cartes">
          <h2 className="cartes-t">Une carte à envoyer</h2>
          <div className="cartes">
            {CARTES.map((c, i) => (
              <figure key={c.id}>
                {/* Déjà en deux tailles, servies telles quelles : voir components/ramadan/Feuille.tsx */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="sheet"
                  src={`${IMG}-${c.id}-480.webp`}
                  srcSet={`${IMG}-${c.id}-480.webp 480w, ${IMG}-${c.id}.webp 900w`}
                  sizes="(max-width: 899px) 72vw, 238px"
                  alt={c.alt}
                  width={900}
                  height={1125}
                  loading={i ? 'lazy' : 'eager'}
                  fetchPriority={i ? undefined : 'high'}
                  decoding="async"
                />
                <figcaption>
                  <b>{c.nom}</b>
                  <span>
                    D’après l’affiche <Link href={`/affiches/${c.slug}`}>{c.affiche}</Link>
                  </span>
                  <Envoyer file={`${CARTE}-${c.id}.jpg`}>Envoyer</Envoyer>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="small">
            {fr('Gratuites, sans compte ni e-mail. Pour les donner en main propre : ')}
            <a href={PDF} target="_blank" rel="noopener">
              les quatre sur une feuille A4, à découper
            </a>
            {fr('. Nos dessins sont faits sur ordinateur, et les tissus viennent du musée d’art de Cleveland.')}
          </p>
        </div>
        <AuMur product={getAffiche('ahlan-wa-sahlan')!} title="Ce jour-là, on sonne souvent">
          Ahlan wa sahlan, bienvenue : une affiche pour l’entrée.
        </AuMur>
      </div>

      <section className="sec" aria-labelledby="repondreT">
        <div className="sec-head">
          <h2 id="repondreT">{fr('Que répondre à « Aïd moubarak » ?')}</h2>
        </div>
        <p className="sub sec-sub">{fr('Il n’y a pas de formule obligatoire. On rend le souhait, c’est tout.')}</p>
        <dl className="tips">
          <div>
            <dt>{fr('« Aïd moubarak à vous aussi »')}</dt>
            <dd>Le plus simple. On renvoie les mêmes mots.</dd>
          </div>
          <div>
            <dt>{fr('« Taqabbala Allahou minna wa minkoum »')}</dt>
            <dd>
              <span className="ar phrase" lang="ar" dir="rtl">
                تقبل الله منا ومنكم
              </span>
              {fr('Qu’Allah accepte de nous et de vous. Les compagnons du Prophète se disaient ces mots le jour de la fête ')}(
              <Away href="https://islamqa.info/fr/answers/36442">IslamQA</Away>).
            </dd>
          </div>
          <div>
            <dt>{fr('« Merci, bonne fête à vous ! »')}</dt>
            <dd>
              {fr('En français, c’est très bien aussi. Un savant le rappelle : pour ce souhait, aucune formule n’est fixée ')}(
              <Away href="https://islamqa.info/fr/answers/49021">IslamQA</Away>).
            </dd>
          </div>
        </dl>
      </section>

      <section className="sec" id="messages" aria-labelledby="messagesT">
        <div className="sec-head">
          <h2 id="messagesT">Des messages à copier</h2>
        </div>
        <p className="sub sec-sub">Changez un mot, ajoutez un prénom. C’est ce qui fait la différence avec un message transféré.</p>
        <div className="cards-say copies">
          <figure>
            <figcaption className="cap">En arabe</figcaption>
            <blockquote className="ar" lang="ar" dir="rtl">
              {AID}
            </blockquote>
            <Copier text={AID} />
          </figure>
          {MESSAGES.map(([pour, texte]) => (
            <figure key={pour}>
              <figcaption className="cap">{pour}</figcaption>
              <blockquote>{fr(texte)}</blockquote>
              <Copier text={texte} />
            </figure>
          ))}
        </div>
      </section>

      <section className="sec" aria-labelledby="formulesT">
        <div className="sec-head">
          <h2 id="formulesT">{fr('Moubarak, saïd ou mabrouk ?')}</h2>
        </div>
        <p className="sub sec-sub">Tout se dit. Ça dépend surtout de la famille et du pays.</p>
        <dl className="formules">
          {FORMULES.map(([dit, ar, sens]) => (
            <div key={dit}>
              <dt>
                {dit}
                {ar && (
                  <span className="ar" lang="ar" dir="rtl">
                    {ar}
                  </span>
                )}
              </dt>
              <dd>{fr(sens)}</dd>
            </div>
          ))}
        </dl>
        <p className="small">
          Sources :{' '}
          <Away href="https://www.middleeasteye.net/fr/actu-et-enquetes/aid-fitr-ramadan-moubarak-voeux-differentes-langues-musulmans-islam">Middle East Eye</Away>,{' '}
          <Away href="https://al-dirassa.com/fr/how-to-say-happy-eid-in-arabic">Al-dirassa</Away>,{' '}
          <Away href="https://observalgerie.com/2023/04/20/societe/voeux-traditions-zakat-priere-aid-el-fitr/">ObservAlgérie</Away>,{' '}
          <Away href="https://en.wikipedia.org/wiki/Eid_Mubarak">Wikipédia</Away>.
        </p>
      </section>

      <section className="sec" aria-labelledby="matinT">
        <div className="sec-head">
          <h2 id="matinT">Le matin de l’Aïd</h2>
        </div>
        <p className="sub sec-sub">
          {fr('En 2027, l’Aïd el-Fitr est le mardi 9 mars, ')}
          <Away href={RAMADAN.source}>selon le CFCM</Away>.
        </p>
        <dl className="tips">
          <div>
            <dt>La zakat al-fitr, avant la prière</dt>
            <dd>
              Elle se donne avant de partir prier (<Away href="https://sunnah.com/bukhari:1503">Boukhari, 1503</Away>
              {fr('). En 2026, la Grande Mosquée de Paris l’avait fixée à 7 € par personne ')}(
              <Away href="https://www.grandemosqueedeparis.fr/zakat-al-fitr">son annonce</Away>). Pour 2027, demandez à votre mosquée.
            </dd>
          </div>
          <div>
            <dt>Quelques dattes avant de sortir</dt>
            <dd>
              Le Prophète, paix et salut sur lui, en mangeait un nombre impair avant d’aller prier (<Away href="https://sunnah.com/bukhari:953">Boukhari, 953</Away>).
            </dd>
          </div>
          <div>
            <dt>Le takbir sur le chemin</dt>
            <dd>
              {fr('On répète « Allahou akbar » depuis la veille, jusqu’à l’arrivée de l’imam ')}(<Away href="https://islamqa.info/fr/answers/36442">IslamQA</Away>).
            </dd>
          </div>
          <div>
            <dt>Un autre chemin pour rentrer</dt>
            <dd>
              Le jour de la fête, il ne reprenait pas la même route au retour (<Away href="https://sunnah.com/bukhari:986">Boukhari, 986</Away>).
            </dd>
          </div>
        </dl>
      </section>

      <section className="sec" aria-labelledby="affichesT">
        <div className="sec-head">
          <h2 id="affichesT">Un mot qui reste après la fête</h2>
          <Link className="lnk" href="/affiches">
            Tout voir
          </Link>
        </div>
        <p className="sub sec-sub">
          {fr('Nos affiches en calligraphie arabe, vendues sans cadre.')}
          {order && fr(` ${untilLine(order, true)}`)}
        </p>
        <div className="hscroll by3">
          {POSTERS.flatMap((s) => getAffiche(s) ?? []).map((p) => (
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
          <Link className="lnk" href="/idees-cadeaux/ramadan-aid">
            Idées cadeaux pour l’Aïd
          </Link>
          <Link className="lnk" href={RAMADAN.path}>
            Les horaires du Ramadan {RAMADAN.year}
          </Link>
          <Link className="lnk" href="/nuit-du-destin">
            La nuit du destin
          </Link>
        </p>
      </section>
    </div>
  )
}
