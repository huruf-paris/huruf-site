import Link from 'next/link'
import localFont from 'next/font/local'
import Away from '@/components/Away'
import Faq from '@/components/Faq'
import Icon from '@/components/Icon'
import ShareButton from '@/components/ShareButton'
import PosterCard from '@/components/affiches/PosterCard'
import AuMur from '@/components/guide/AuMur'
import Nuits, { CeSoir } from '@/components/ramadan/Nuits'
import { getAffiche } from '@/data/affiches'
import { nuitsDe, serre } from '@/data/destin'
import { monthMoment, untilLine } from '@/data/moments'
import { BASMALA, INVOCATION, NOTE, SOURATE } from '@/data/qadr'
import { RAMADAN } from '@/data/ramadan'
import { VILLES } from '@/data/ramadan-villes'
import { parisDay } from '@/lib/dates'
import { fr } from '@/lib/format'
import { pageMeta, trail } from '@/lib/seo'

const PATH = '/nuit-du-destin'
const IMG = '/images/nuit-du-destin'
const PDF = `/telechargements/nuit-du-destin-${RAMADAN.year}.pdf`
const PHONE = `/telechargements/nuit-du-destin-${RAMADAN.year}-telephone.jpg`

export const metadata = pageMeta({
  title: `Nuit du destin ${RAMADAN.year} : dates, heures et invocation`,
  absoluteTitle: true,
  description: `Les dernières nuits du Ramadan ${RAMADAN.year}, leurs heures dans ${VILLES.length} villes, l’invocation en arabe et en phonétique, et une feuille A4 gratuite à imprimer.`,
  path: PATH,
  image: { url: `${IMG}/partage.jpg`, width: 1200, height: 630, alt: 'La nuit du destin : neuf nuits, de la 21e à la 29e, avec la lune de chacune' },
})

/** Amiri Quran, réduite aux signes de cette page : voir calligraphie/textes/qadr/pour_le_site.py */
const coran = localFont({
  src: '../../styles/polices/amiri-coran-qadr.woff2',
  variable: '--font-coran',
  display: 'block',
  adjustFontFallback: false,
})

const villes = [...VILLES].sort((a, b) => a.nom.localeCompare(b.nom, 'fr')).map(serre)
const paris = villes.find((v) => v.slug === 'paris')!
const n27 = nuitsDe(paris).find((x) => x.n === 27)!

const POSTERS = ['doua', 'ramadan', 'alhamdulillah-nuit', 'nour', 'ayat-al-kursi', 'ar-rahman']

const QUESTIONS: [string, string][] = [
  [
    'Quand est la nuit du destin en 2027 ?',
    'Personne ne connaît sa date. On la cherche du samedi 27 février au soir au lundi 8 mars au matin, dans les dernières nuits du Ramadan. Beaucoup de mosquées veillent surtout la 27e : c’est la nuit du vendredi 5 au samedi 6 mars.',
  ],
  [
    'La 27e nuit, c’est le soir du 26e ou du 27e jour ?',
    'Le soir du 26e jour de jeûne, le vendredi 5 mars. Dans le calendrier musulman, la nuit vient avant le jour : le 27e jour commence donc avec elle.',
  ],
  ['À quelle heure commence-t-elle ?', `Au coucher du soleil, à l’heure de l’iftar. Elle finit au Fajr. À Paris, la 27e nuit va de ${n27.debut} à ${n27.fin}, et son dernier tiers commence à ${n27.tiers}.`],
  [
    'Comment savoir si c’était cette nuit-là ?',
    'Un hadith parle d’un signe : le matin, le soleil se lève sans rayons (Mouslim, 762). Mais ce signe vient après la nuit. Le plus simple est de veiller un peu chacune des dernières nuits.',
  ],
  [
    'Je ne lis pas l’arabe. Comment dire l’invocation ?',
    'La phonétique est écrite sous l’arabe, et le sens en français juste après. Le « ‘ » note le ‘ayn, un son de la gorge que le français n’a pas : écoutez quelqu’un qui le dit bien, puis répétez.',
  ],
  [
    'Puis-je imprimer la feuille pour ma mosquée ou mon association ?',
    'Oui, autant de fois que vous voulez, et la donner autour de vous. Merci de ne pas la vendre et de ne rien y changer.',
  ],
]

export default function NuitDuDestinPage() {
  const order = monthMoment(parisDay(Date.now()), true)
  return (
    <div className={`wrap page guide ${coran.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trail({ name: `Nuit du destin ${RAMADAN.year}`, path: PATH })) }} />
      <div className="guide-top kursi-top avec-mur">
        <div className="guide-txt">
          <h1>
            La nuit du destin <span className="bloc">{RAMADAN.year}</span>
          </h1>
          <p className="sub">{fr('Personne ne connaît sa date. On la cherche dans les dix dernières nuits du Ramadan, surtout les nuits impaires.')}</p>
          <CeSoir ville={paris} />
          <p className="coran kursi-ar" lang="ar" dir="rtl">
            {INVOCATION.ar}
          </p>
          <p className="invoc-ph" lang="ar-Latn">
            {INVOCATION.phonetique}
          </p>
          <p className="invoc-fr">{INVOCATION.sens}</p>
          <a className="btn block" href={PDF} target="_blank" rel="noopener" data-calendrier="nuit-du-destin">
            <Icon name="down" />
            Télécharger la feuille
          </a>
          <p className="small">
            {fr('PDF gratuit, une page A4, sans compte ni e-mail : l’invocation, les nuits, et quatre cases à cocher chaque soir. ')}
            <a href="#heures">Voir les heures de votre ville</a>
          </p>
        </div>
        <div className="guide-fig">
          {/* Aperçus déjà prêts, servis tels quels : voir components/ramadan/Feuille.tsx */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="sheet"
            src={`${IMG}/nuit-du-destin-${RAMADAN.year}-750.webp`}
            srcSet={`${IMG}/nuit-du-destin-${RAMADAN.year}-750.webp 750w, ${IMG}/nuit-du-destin-${RAMADAN.year}.webp 1200w`}
            sizes="(max-width: 899px) 92vw, 500px"
            alt={`La feuille à imprimer : l’invocation de la nuit du destin, et les neuf dernières nuits du Ramadan ${RAMADAN.year} avec leur lune`}
            width={1200}
            height={1697}
            fetchPriority="high"
            decoding="async"
          />
          <ShareButton path={PATH} text={`La nuit du destin ${RAMADAN.year} : les dates, les heures et l’invocation :`}>
            Envoyer à un proche
          </ShareButton>
        </div>
        <AuMur product={getAffiche('doua')!} title="L’invocation, au mur">
          Dou’a : des fils d’encre partent du mot et montent.
        </AuMur>
      </div>

      <section className="sec" id="heures" aria-labelledby="heuresT">
        <div className="sec-head">
          <h2 id="heuresT">Les dernières nuits, et leurs heures</h2>
        </div>
        <p className="sub sec-sub">Une nuit commence à l’iftar et finit au Fajr. Les nuits impaires sont en foncé.</p>
        <Nuits villes={villes} depart="paris" />
        <p className="also">
          <b>{fr('Neuf nuits, ou dix ?')}</b>{' '}
          {fr('Le CFCM annonce un mois de 29 jours, donc neuf nuits, de la 21e à la 29e ')}(<Away href={RAMADAN.source}>son annonce</Away>
          {fr('). Si votre mosquée compte 30 jours, il y a une 30e nuit, du lundi 8 au mardi 9 mars.')}
        </p>
      </section>

      <section className="sec" aria-labelledby="pourquoiT">
        <div className="sec-head">
          <h2 id="pourquoiT">{fr('Pourquoi parle-t-on de la 27e nuit ?')}</h2>
        </div>
        <dl className="tips">
          <div>
            <dt>Ce que disent les hadiths</dt>
            <dd>
              {fr('De la chercher dans les nuits impaires des dix dernières ')}(<Away href="https://sunnah.com/bukhari:2017">Boukhari, 2017</Away>
              {fr('). Un autre raconte que la date allait être donnée, quand deux hommes se sont disputés : elle a été reprise. Il reste à la chercher la 29e, la 27e et la 25e ')}
              (<Away href="https://sunnah.com/bukhari:2023">Boukhari, 2023</Away>).
            </dd>
          </div>
          <div>
            <dt>Un compagnon l’a juré</dt>
            <dd>
              {fr(
                'Oubayy ibn Ka‘b jurait que c’était la 27e. Il s’appuyait sur un signe appris du Prophète, paix et salut sur lui : ce matin-là, le soleil se lève sans rayons '
              )}
              (<Away href="https://sunnah.com/muslim:762a">Mouslim, 762</Away>). C’est la nuit que beaucoup de mosquées veillent.
            </dd>
          </div>
          <div>
            <dt>Mais personne ne peut l’affirmer</dt>
            <dd>
              {fr('Des savants le rappellent : sans preuve, on ne fixe pas cette nuit. La 27e est l’une des plus probables, pas la seule ')}(
              <Away href="https://islamqa.info/fr/answers/36832">IslamQA</Away>).
            </dd>
          </div>
          <div>
            <dt>{fr('Que veut dire al-Qadr ?')}</dt>
            <dd>
              {fr('Le décret, le destin, et aussi la valeur ')}(<Away href="https://quran.com/fr/surah/al-qadr/info">Quran.com</Away>
              {fr('). En arabe, on dit laylat al-qadr : ')}
              <span className="ar" lang="ar">
                ليلة القدر
              </span>
              .
            </dd>
          </div>
        </dl>
      </section>

      <section className="sec" aria-labelledby="faireT">
        <div className="sec-head">
          <h2 id="faireT">Que faire ces nuits-là</h2>
        </div>
        <dl className="tips">
          <div>
            <dt>Prier</dt>
            <dd>
              Celui qui passe cette nuit en prière, avec foi et en espérant la récompense, voit ses péchés passés pardonnés (
              <Away href="https://hadeethenc.com/fr/browse/hadith/4202">Boukhari, 2014</Away>).
            </dd>
          </div>
          <div>
            <dt>Dire l’invocation</dt>
            <dd>
              {fr('Aïcha avait demandé quoi dire si elle rencontrait cette nuit. La réponse tient en une phrase : c’est celle du haut de la page ')}(
              <Away href="https://sunnah.com/ibnmajah:3850">Ibn Majah, 3850</Away>).
            </dd>
          </div>
          <div>
            <dt>Garder des forces pour la fin</dt>
            <dd>
              {fr('Au dernier tiers de la nuit, dit un hadith, Allah demande qui L’invoque, pour lui répondre ')}(
              <Away href="https://sunnah.com/bukhari:1145">Boukhari, 1145</Away>). L’heure est dans le tableau, pour votre ville.
            </dd>
          </div>
          <div>
            <dt>Réveiller la maison</dt>
            <dd>
              Quand venaient les dix dernières nuits, le Prophète veillait et réveillait sa famille (<Away href="https://sunnah.com/bukhari:2024">Boukhari, 2024</Away>).
            </dd>
          </div>
          <div>
            <dt>Donner un peu chaque soir</dt>
            <dd>Certains gardent une petite somme pour chacune de ces nuits. Comme ça, aucune n’est oubliée.</dd>
          </div>
          <div>
            <dt>Quand on a ses règles</dt>
            <dd>
              {fr('On ne prie pas et on ne jeûne pas. Le reste est ouvert : lire le Coran, invoquer, demander pardon ')}(
              <Away href="https://islamqa.info/fr/answers/26753">IslamQA</Away>).
            </dd>
          </div>
          <div>
            <dt>Avec les enfants</dt>
            <dd>{fr('Un quart d’heure suffit : une lampe, les cinq versets de la sourate, une case à cocher sur la feuille. Puis au lit.')}</dd>
          </div>
        </dl>
      </section>

      <section className="sec" id="sourate" aria-labelledby="sourateT">
        <div className="sec-head">
          <h2 id="sourateT">La sourate al-Qadr</h2>
        </div>
        <p className="sub sec-sub">La sourate 97 parle de cette nuit, en cinq versets.</p>
        <p className="coran basmala" lang="ar" dir="rtl">
          {BASMALA}
        </p>
        <ol className="kursi">
          {SOURATE.map(([a, p, f], i) => (
            <li key={p}>
              <span className="kn">{i + 1}</span>
              <p className="coran ka" lang="ar" dir="rtl">
                {a}
              </p>
              <p className="kp" lang="ar-Latn">
                {p}
              </p>
              <p className="kf">
                {f.split('[1]')[0]}
                {f.includes('[1]') && (
                  <>
                    <sup>
                      <a href="#note">[1]</a>
                    </sup>
                    {f.split('[1]')[1]}
                  </>
                )}
              </p>
            </li>
          ))}
        </ol>
        <p className="small" id="note">
          {NOTE}
        </p>
        <p className="small">
          <Away href="https://quran.com/fr/97">Écouter la sourate sur Quran.com</Away>. Texte arabe du mushaf de Médine, comparé signe par signe sur{' '}
          <Away href="https://quranenc.com">QuranEnc.com</Away>, Quran.com et <Away href="https://tanzil.net">Tanzil.net</Away>. Traduction de Muhammad
          Hamidullah publiée par <Away href="https://quranenc.com/fr/browse/french_hameedullah">QuranEnc.com</Away>, version 1.0.5, sans aucun changement.
          La phonétique est de nous.
        </p>
      </section>

      <section className="sec cal-band" aria-labelledby="telT">
        <a className="cal-img" href={PHONE} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/telephone.webp`} alt="" width={620} height={1102} loading="lazy" decoding="async" />
        </a>
        <div className="room-txt">
          <h2 id="telT">Et sur votre téléphone</h2>
          <p>{fr('L’invocation et les neuf nuits, au format de l’écran. À garder dans vos photos, ou en fond d’écran jusqu’à l’Aïd.')}</p>
          <a className="btn ghost" href={PHONE} target="_blank" rel="noopener" data-calendrier="nuit-du-destin-telephone">
            Ouvrir l’image
          </a>
        </div>
      </section>

      <section className="sec" aria-labelledby="affichesT">
        <div className="sec-head">
          <h2 id="affichesT">Des mots pour ces soirs-là</h2>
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

      <section className="sec tight" aria-labelledby="questionsT">
        <div className="sec-head">
          <h2 id="questionsT">Questions</h2>
        </div>
        <Faq items={QUESTIONS.map(([q, a]) => [fr(q), fr(a)])} />
        <p className="page-links">
          <Link className="lnk" href={RAMADAN.path}>
            Les horaires du Ramadan {RAMADAN.year}
          </Link>
          <Link className="lnk" href="/ayat-al-kursi">
            Ayat al-Kursi, phrase par phrase
          </Link>
          <Link className="lnk" href="/aid-moubarak">
            Aïd moubarak : quoi répondre, et des cartes
          </Link>
        </p>
      </section>
    </div>
  )
}
