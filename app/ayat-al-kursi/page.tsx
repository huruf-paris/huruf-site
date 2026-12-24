import Image from '@/components/Img'
import Link from 'next/link'
import localFont from 'next/font/local'
import Faq from '@/components/Faq'
import Icon from '@/components/Icon'
import ShareButton from '@/components/ShareButton'
import Until from '@/components/Until'
import PosterCard from '@/components/affiches/PosterCard'
import AuMur from '@/components/guide/AuMur'
import { getAffiche } from '@/data/affiches'
import { KURSI_AR, NOTE, PHRASES } from '@/data/kursi'
import { fr } from '@/lib/format'
import { pageMeta, trail } from '@/lib/seo'

const PATH = '/ayat-al-kursi'
const IMG = '/images/ayat-al-kursi'
const PDF = '/telechargements/ayat-al-kursi.pdf'
const PHONE = '/telechargements/ayat-al-kursi-telephone.jpg'

export const metadata = pageMeta({
  title: 'Ayat al-Kursi : arabe, phonétique, français et PDF',
  absoluteTitle: true,
  description:
    'Le verset du Trône en arabe, en phonétique et en français, phrase par phrase. Une belle feuille A4 à imprimer, gratuite, sans compte ni e-mail.',
  path: PATH,
  image: { url: `${IMG}/partage.jpg`, width: 1200, height: 630, alt: 'Ayat al-Kursi, le verset du Trône : neuf phrases qui se répondent' },
})

/**
 * Amiri Quran, réduite aux seuls signes du verset : 36 Ko, chargée sur cette page seulement. « block » : si elle tarde,
 * rien ne s'affiche un instant, plutôt qu'un verset mal dessiné par la police du téléphone.
 */
const coran = localFont({
  src: '../../styles/polices/amiri-coran-kursi.woff2',
  variable: '--font-coran',
  display: 'block',
  adjustFontFallback: false,
})

/** Les phrases qui se répondent, de l'extérieur vers le milieu */
const PAIRS: [number[], string, string][] = [
  [[1, 9], 'Deux noms d’Allah', 'Al-Hayy et al-Qayyoûm au début, al-‘Aliyy et al-‘Azhîm à la fin.'],
  [[2, 8], 'Aucune fatigue', 'Ni somnolence ni sommeil. Puis une garde qui ne Lui coûte aucune peine.'],
  [[3, 7], 'Les cieux et la terre', 'As-samâwât, al-ard : les mêmes mots, dans les deux phrases.'],
  [[4, 6], 'Une seule exception', 'Le mot illâ, « sauf », est dans les deux : sauf avec Sa permission, sauf ce qu’Il veut.'],
  [[5], 'Au milieu, seule', 'L’arabe y parle de ce qui est devant eux et de ce qui est derrière eux.'],
]

const QUESTIONS: [string, string][] = [
  [
    'Que veut dire Kursi ?',
    'Le mot veut dire « siège ». En français, on dit souvent le Trône. Certains commentateurs y voient la science d’Allah : la note de la traduction le rappelle.',
  ],
  [
    'La phonétique suffit-elle ?',
    'Elle aide à commencer. Mais plusieurs sons de l’arabe n’existent pas en français, et une lettre mal dite peut changer un mot. Écoutez un récitant, puis passez aux lettres arabes dès que vous le pouvez.',
  ],
  ['Combien de mots, combien de lettres ?', '50 mots. En orthographe courante, 189 lettres et 80 points.'],
  [
    'Puis-je imprimer la feuille pour une classe ou une mosquée ?',
    'Oui, autant de fois que vous voulez, et la donner autour de vous. Merci de ne pas la vendre et de ne rien y changer.',
  ],
  [
    'C’est vraiment gratuit ?',
    'Oui. Le fichier s’ouvre tout de suite, nous ne demandons ni compte ni e-mail. Nous vendons des affiches et des tableaux de calligraphie arabe ; cette feuille est un cadeau.',
  ],
]

/** Un rond de couleur : la 1 a la couleur de la 9, la 2 celle de la 8… */
const Rond = ({ n }: { n: number }) => <span className={`kn k${Math.min(n, 10 - n)}`}>{n}</span>

const Away = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener">
    {children}
  </a>
)

export default function KursiPage() {
  const posters = ['ayat-al-kursi', 'duo-kursi-hasbunallah', 'trio-versets'].flatMap((slug) => getAffiche(slug) ?? [])
  return (
    <div className={`wrap page guide ${coran.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trail({ name: 'Ayat al-Kursi', path: PATH })) }} />
      <div className="guide-top kursi-top avec-mur">
        <div className="guide-txt">
          <h1>
            Ayat al-Kursi, <span className="bloc">le verset du Trône</span>
          </h1>
          <p className="sub">{fr('Sourate 2, verset 255 : en arabe, en phonétique et en français.')}</p>
          <p className="coran kursi-ar" lang="ar" dir="rtl">
            {KURSI_AR}
          </p>
          <a className="btn block" href={PDF} target="_blank" rel="noopener">
            <Icon name="down" />
            Télécharger la feuille
          </a>
          <p className="small">
            {fr('PDF gratuit, une page A4, sans compte ni e-mail.')}{' '}
            <a href="#phrases">Lire ici, phrase par phrase</a>
          </p>
        </div>
        <div className="guide-fig">
          {/* Aperçus déjà prêts, servis tels quels : voir components/ramadan/Feuille.tsx */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="sheet"
            src={`${IMG}/ayat-al-kursi-phonetique-francais-750.webp`}
            srcSet={`${IMG}/ayat-al-kursi-phonetique-francais-750.webp 750w, ${IMG}/ayat-al-kursi-phonetique-francais.webp 1200w`}
            sizes="(max-width: 899px) 92vw, 500px"
            alt="La feuille à imprimer : Ayat al-Kursi en neuf phrases, en arabe, en phonétique et en français"
            width={1200}
            height={1697}
            loading="lazy"
            decoding="async"
          />
          <ShareButton path={PATH} text="Ayat al-Kursi, avec la phonétique et une feuille à imprimer :">
            Envoyer à un proche
          </ShareButton>
        </div>
        <AuMur product={posters[0]} title="Le verset, au mur">
          Une ligne par phrase, et une étoile à la place de chaque point.
        </AuMur>
      </div>

      <section className="sec" id="phrases" aria-labelledby="phrasesT">
        <div className="sec-head">
          <h2 id="phrasesT">Phrase par phrase</h2>
        </div>
        <p className="sub sec-sub">{fr('Le verset a neuf phrases. Celles qui ont la même couleur se répondent.')}</p>
        <ol className="kursi">
          {PHRASES.map(([a, p, f], i) => (
            <li key={p}>
              <Rond n={i + 1} />
              <p className="coran ka" lang="ar" dir="rtl">
                {a}
              </p>
              <p className="kp" lang="ar-Latn">
                {p}
              </p>
              <p className="kf">
                {f.replace('[1]', '')}
                {f.includes('[1]') && (
                  <sup>
                    <a href="#note">[1]</a>
                  </sup>
                )}
              </p>
            </li>
          ))}
        </ol>
        <p className="also">
          <b>{fr('Pour lire la phonétique : ')}</b>
          {fr(
            'â, î et oû se tiennent plus longtemps. Kh se racle, comme la jota espagnole. Dh se dit comme le « th » anglais de « this », et zh comme un dh plus épais. Q se prononce au fond de la gorge. H se souffle toujours. Le signe ‘ est le ‘ayn, un son que le français n’a pas : '
          )}
          <Away href="https://quran.com/fr/2/255">écoutez le verset sur Quran.com</Away>.
        </p>
        <p className="small" id="note">
          {NOTE}
        </p>
        <p className="small">
          Texte arabe du mushaf de Médine, comparé signe par signe sur <Away href="https://quranenc.com">QuranEnc.com</Away>,{' '}
          <Away href="https://quran.com/fr/2/255">Quran.com</Away> et <Away href="https://tanzil.net">Tanzil.net</Away>. Traduction de Muhammad
          Hamidullah publiée par <Away href="https://quranenc.com/fr/browse/french_hameedullah">QuranEnc.com</Away>, version 1.0.5, sans aucun
          changement. La phonétique est de nous.
        </p>
      </section>

      <section className="sec" aria-labelledby="miroirT">
        <div className="sec-head">
          <h2 id="miroirT">Comme dans un miroir</h2>
        </div>
        <p className="sub sec-sub">
          {fr('La première phrase répond à la dernière, la deuxième à l’avant-dernière, et ainsi de suite. C’est un bon repère pour apprendre le verset.')}
        </p>
        <ul className="paires">
          {PAIRS.map(([ns, t, d]) => (
            <li key={t}>
              <span className="ronds">
                {ns.map((n) => (
                  <Rond key={n} n={n} />
                ))}
              </span>
              <p>
                <b>{t}.</b> {fr(d)}
              </p>
            </li>
          ))}
        </ul>
        <p className="small">
          {fr('Cette construction est décrite par plusieurs auteurs, ')}
          <Away href="https://tarteel.ai/blog/the-hidden-beauty-of-ayat-al-kursis-mirror-structure/">par exemple ici, en anglais</Away>. Ce n’est
          pas une explication religieuse du verset.
        </p>
      </section>

      <section className="sec" aria-labelledby="apprendreT">
        <div className="sec-head">
          <h2 id="apprendreT">L’apprendre en neuf soirs</h2>
        </div>
        <p className="sub sec-sub">
          Une phrase par soir, la feuille sur la table de nuit.{' '}
          <Until day="2027-01-30">{fr('Si vous commencez le samedi 30 janvier, le neuvième soir tombe la veille du Ramadan 2027.')}</Until>
        </p>
        <ol className="how">
          <li>
            <b>Un soir, une phrase.</b> Écoutez un récitant, suivez sur la feuille, puis redites la phrase sans regarder.
          </li>
          <li>
            <b>Le lendemain, reprenez du début.</b> Dites d’abord les phrases des soirs d’avant, puis ajoutez la nouvelle.
          </li>
          <li>
            <b>Au sixième soir, pensez au miroir.</b> La 6 répond à la 4, la 7 à la 3, la 8 à la 2 et la 9 à la 1.
          </li>
        </ol>
      </section>

      <section className="sec" aria-labelledby="quandT">
        <div className="sec-head">
          <h2 id="quandT">Où il se trouve, quand le réciter</h2>
        </div>
        <dl className="tips">
          <div>
            <dt>Dans le Coran</dt>
            <dd>
              {fr('C’est le verset 255 de la sourate 2, al-Baqara. On entend parfois « sourate Ayat al-Kursi » : ce n’est pas une sourate, c’est un seul verset.')}
            </dd>
          </div>
          <div>
            <dt>Le plus grand verset</dt>
            <dd>
              {fr(
                'Le Prophète, paix et salut sur lui, demande à Oubayy ibn Ka‘b quel est le plus grand verset du Livre. Oubayy répond par les premiers mots de celui-ci, et le Prophète le félicite de son savoir '
              )}
              (<Away href="https://sunnah.com/muslim:810">Mouslim, 810</Away>).
            </dd>
          </div>
          <div>
            <dt>Au moment de dormir</dt>
            <dd>
              {fr(
                'Abou Hourayra garde les dons du Ramadan et surprend un voleur. Celui-ci lui conseille de réciter ce verset en allant au lit, et le Prophète confirme que le conseil est vrai '
              )}
              (<Away href="https://sunnah.com/bukhari:5010">Boukhari, 5010</Away>).
            </dd>
          </div>
          <div>
            <dt>Après chaque prière obligatoire</dt>
            <dd>
              Un hadith rapporté par Abou Oumama le recommande (
              <Away href="https://hadeethenc.com/en/browse/hadith/10950">an-Nasa’i, as-Sounan al-Koubra, 9848</Away>).
            </dd>
          </div>
          <div>
            <dt>{fr('100, 313 ou 1 000 fois ?')}</dt>
            <dd>
              Nous n’avons trouvé aucun hadith authentique qui fixe un nombre. Un avis publié par{' '}
              <Away href="https://www.islamweb.net/fr/fatwa/238783/">Islamweb</Away> conseille de ne pas s’en imposer un sans preuve.
            </dd>
          </div>
          <div>
            <dt>Comment l’écrire</dt>
            <dd>
              On lit aussi ayat al koursi, ayatoul koursi, ayat kursi ou ayet el kursi. En arabe :{' '}
              <span className="ar" lang="ar">
                آية الكرسي
              </span>
              .
            </dd>
          </div>
        </dl>
      </section>

      <section className="sec" aria-labelledby="imagesT">
        <div className="sec-head">
          <h2 id="imagesT">Le verset en image</h2>
        </div>
        <div className="kursi-img">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="sheet"
              src={`${IMG}/ayat-al-kursi-arabe-750.webp`}
              srcSet={`${IMG}/ayat-al-kursi-arabe-750.webp 750w, ${IMG}/ayat-al-kursi-arabe.webp 1500w`}
              sizes="(max-width: 899px) 92vw, 640px"
              alt="Ayat al-Kursi écrit en arabe, noir sur blanc, avec toutes les voyelles"
              width={1500}
              height={1246}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <b>Noir sur blanc</b> Pour le lire en grand, ou le recopier.{' '}
              <a className="lnk" href={`${IMG}/ayat-al-kursi-arabe.webp`} target="_blank" rel="noopener">
                Ouvrir l’image
              </a>
            </figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="sheet"
              src={`${IMG}/ayat-al-kursi-telephone.webp`}
              alt="Ayat al-Kursi en neuf lignes, au format d’un écran de téléphone"
              width={620}
              height={1102}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <b>Pour le téléphone</b> À garder dans vos photos, pour l’avoir avec vous.{' '}
              <a className="lnk" href={PHONE} target="_blank" rel="noopener">
                Ouvrir l’image
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="sec" aria-labelledby="afficheT">
        <div className="sec-head">
          <h2 id="afficheT">Neuf lignes, et 80 étoiles</h2>
          <Link className="lnk" href="/affiches">
            Tout voir
          </Link>
        </div>
        <div className="kursi-ciel">
          <Link className="ciel-img" href="/affiches/ayat-al-kursi" tabIndex={-1} aria-hidden="true">
            <Image src="/images/affiches/ayat-al-kursi-3.webp" alt="" width={1080} height={1080} sizes="(max-width: 899px) 92vw, 480px" />
          </Link>
          <div className="room-txt">
            <p>
              {fr(
                'Nous avons aussi dessiné ce verset en affiche, comme un ciel de nuit. Il y a une ligne par phrase, et une étoile à la place de chaque point : 80 en tout.'
              )}
            </p>
            <p>
              <b>Avant d’accrocher un verset.</b> {fr('Les avis diffèrent. Ibn Baz l’accepte dans un endroit respecté, pour s’en souvenir (')}
              <Away href="https://islamqa.info/fr/answers/170071">sa réponse</Away>
              {'). D’autres savants le déconseillent ('}
              <Away href="https://islamqa.info/fr/answers/254">un autre avis</Away>
              {fr('). Une affiche ne protège pas une maison : elle rappelle un texte. Parlez-en à votre imam.')}
            </p>
            <Link className="btn" href="/affiches/ayat-al-kursi">
              Voir l’affiche
            </Link>
          </div>
        </div>
        <div className="hscroll by3">
          {posters.map((p) => (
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
          <Link className="lnk" href="/ramadan">
            Les horaires du Ramadan 2027
          </Link>
          <Link className="lnk" href="/calendrier-ramadan">
            Un calendrier à colorier pour les enfants
          </Link>
          <Link className="lnk" href="/affiches">
            Toutes les affiches sans cadre
          </Link>
        </p>
      </section>
    </div>
  )
}
