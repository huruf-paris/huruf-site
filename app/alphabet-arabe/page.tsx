import Link from 'next/link'
import localFont from 'next/font/local'
import Faq from '@/components/Faq'
import Icon from '@/components/Icon'
import ShareButton from '@/components/ShareButton'
import PosterCard from '@/components/affiches/PosterCard'
import Dessin from '@/components/guide/Dessin'
import { getAffiche } from '@/data/affiches'
import { ALPHABET, forms, LETTERS } from '@/data/alphabet'
import { fr } from '@/lib/format'
import { pageMeta, trail } from '@/lib/seo'

const IMG = '/images/alphabet-arabe'
const FILE = '/telechargements/alphabet-arabe'

export const metadata = pageMeta({
  title: 'Alphabet arabe à imprimer : 28 lettres, PDF gratuit',
  absoluteTitle: true,
  description:
    'Les 28 lettres de l’alphabet arabe : leur nom, leur son, leurs quatre formes. Une affiche A4 ou A3 et 28 lettres à colorier, gratuites, sans e-mail.',
  path: ALPHABET,
  image: { url: `${IMG}/partage.jpg`, width: 1200, height: 630, alt: 'Les 28 lettres de l’alphabet arabe, avec leurs points en couleur' },
})

/** Amiri, réduite aux lettres et à leur trait d'attache : 32 Ko, chargée sur cette page seulement (licence à côté du fichier) */
const lettres = localFont({ src: '../../styles/polices/amiri-lettres.woff2', variable: '--font-lettres', display: 'swap', adjustFontFallback: false })

const SHEETS: { img: string; alt: string; title: string; text: string; pdf: string; button: string }[] = [
  {
    img: 'a-colorier',
    alt: 'Une feuille à colorier : la lettre bâ’ en grand, ses quatre formes à repasser, et le mot bâb, la porte',
    title: 'Les lettres à colorier',
    text: 'Une lettre par page, ses formes à repasser, et un mot qui commence par elle. 28 pages.',
    pdf: 'a-colorier',
    button: 'Ouvrir les coloriages',
  },
  {
    img: 'quatre-formes',
    alt: 'Le tableau des 28 lettres arabes : seule, au début, au milieu et à la fin du mot',
    title: 'Le tableau des quatre formes',
    text: 'Seule, au début, au milieu, à la fin du mot : les 28 lettres sur une page.',
    pdf: 'quatre-formes',
    button: 'Ouvrir le tableau',
  },
]

const QUESTIONS: [string, string][] = [
  [
    'L’alphabet arabe a-t-il 28 ou 29 lettres ?',
    'On en compte 28. Le 29 vient d’un autre comptage, qui ajoute la hamza (ء), le petit signe qu’on voit souvent sur l’alif.',
  ],
  [
    'Pourquoi les lettres changent-elles de forme ?',
    'Parce que l’arabe s’écrit attaché, même dans un livre. La lettre s’adapte à sa place : seule, au début, au milieu ou à la fin du mot. Son dessin et ses points restent presque les mêmes, ce sont surtout les attaches qui changent.',
  ],
  ['Dans quel sens lit-on ?', 'De droite à gauche. Les nombres font exception : ils se lisent de gauche à droite, comme en français.'],
  [
    'Combien de temps pour apprendre l’alphabet ?',
    'Les sites de cours parlent d’un à deux mois, avec 10 à 30 minutes par jour. Les lettres seules viennent souvent en une à deux semaines, leurs formes attachées demandent plus de pratique.',
  ],
  [
    'À quel âge commencer ?',
    'Colorier les lettres et les reconnaître, dès la maternelle. Les tracer, plutôt vers 5 ou 6 ans, quand la main suit mieux.',
  ],
  [
    'Puis-je imprimer les feuilles pour une classe ?',
    'Oui, autant de fois que vous voulez, et les donner autour de vous. Nous ne demandons ni compte ni e-mail. Merci de ne pas les vendre.',
  ],
]

export default function AlphabetPage() {
  const posters = ['nour', 'waw', 'chukr', 'rahma', 'darna', 'sabr'].flatMap((slug) => getAffiche(slug) ?? [])
  return (
    <div className={`wrap page guide alpha ${lettres.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trail({ name: 'Alphabet arabe', path: ALPHABET })) }} />
      <div className="guide-top">
        <div className="guide-txt">
          <h1>
            L’alphabet arabe, <span className="bloc">à imprimer</span>
          </h1>
          <p className="sub">28 lettres, avec leurs points en couleur. Une affiche pour le mur, des feuilles pour les petites mains.</p>
          <a className="btn block" href={`${FILE}-a-imprimer-a4.pdf`} target="_blank" rel="noopener">
            <Icon name="down" />
            Télécharger l’affiche
          </a>
          <p className="small">
            PDF gratuit, en A4, sans compte ni e-mail. Aussi{' '}
            <a href={`${FILE}-a-imprimer-a3.pdf`} target="_blank" rel="noopener">
              en grand, A3
            </a>
            .
          </p>
        </div>
        <div className="guide-fig">
          <Dessin
            className="sheet"
            src={`${IMG}/alphabet-arabe-a-imprimer`}
            small={750}
            height={1697}
            alt="L’alphabet arabe à imprimer : les 28 lettres et leur nom, un point en ocre, deux points en terre cuite, trois points en bleu"
            sizes="(max-width: 899px) 92vw, 500px"
            eager
          />
          <ShareButton path={ALPHABET} text="L’alphabet arabe à imprimer et à colorier, gratuit :">
            Envoyer à un proche
          </ShareButton>
        </div>
      </div>

      <section className="sec" aria-labelledby="feuillesT">
        <div className="sec-head">
          <h2 id="feuillesT">À colorier, à repasser</h2>
        </div>
        <div className="sheets">
          {SHEETS.map((s) => (
            <figure key={s.pdf}>
              <Dessin
                className="sheet"
                src={`${IMG}/alphabet-arabe-${s.img}`}
                small={750}
                height={1697}
                alt={s.alt}
                sizes="(max-width: 899px) 78vw, 420px"
              />
              <figcaption>
                <b>{s.title}</b> {fr(s.text)}
                <a className="btn" href={`${FILE}-${s.pdf}.pdf`} target="_blank" rel="noopener">
                  <Icon name="down" />
                  {s.button}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="sec" aria-labelledby="affichesT">
        <div className="sec-head">
          <h2 id="affichesT">Hurûf veut dire «&nbsp;les lettres&nbsp;»</h2>
          <Link className="lnk" href="/affiches">
            Tout voir
          </Link>
        </div>
        <p className="sub sec-sub">
          {fr(
            'C’est le nom de notre boutique. Nous partons d’un mot, nous regardons ses points, et le point de Nour devient un soleil. Des affiches sans cadre, en cinq tailles.',
          )}
        </p>
        <div className="hscroll by3">
          {posters.map((p) => (
            <PosterCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="sec" aria-labelledby="lettresT">
        <div className="sec-head">
          <h2 id="lettresT">Les 28 lettres et leurs quatre formes</h2>
        </div>
        <p className="sub sec-sub">
          {fr('L’arabe se lit de droite à gauche, et les lettres d’un mot s’attachent. Une lettre change donc de forme selon sa place.')}
        </p>
        <table className="formes">
          <thead>
            <tr>
              <th scope="col">Lettre</th>
              <th scope="col">Seule</th>
              <th scope="col">Début</th>
              <th scope="col">Milieu</th>
              <th scope="col">Fin</th>
            </tr>
          </thead>
          <tbody>
            {LETTERS.map((l) => (
              <tr key={l.ar}>
                <th scope="row">
                  {l.name}
                  <small>{fr(l.short)}</small>
                </th>
                {forms(l).map((f, i) => (
                  <td key={i} className={f ? undefined : 'vide'} lang={f ? 'ar' : undefined}>
                    {f ?? <span className="sr">pas de forme à part</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="also">
          {fr('Six lettres ne s’attachent jamais à la suivante :')} <span className="ar">ا د ذ ر ز و</span>.{' '}
          {fr('Au début d’un mot, elles gardent leur forme seule. Dâr, la maison, n’est fait que d’elles : ses trois lettres ne se touchent pas.')}{' '}
          <span className="ar">دار</span>
        </p>
      </section>

      <section className="sec" aria-labelledby="pointT">
        <div className="sec-head">
          <h2 id="pointT">Un point change tout</h2>
        </div>
        <div className="calli-point">
          <Dessin
            src={`${IMG}/alphabet-arabe-points`}
            height={600}
            alt="Trois lettres arabes au même dessin : bâ’ avec un point dessous, tâ’ avec deux points dessus, thâ’ avec trois points dessus"
            sizes="(max-width: 899px) 100vw, 520px"
          />
          <div className="room-txt">
            <p>
              {fr('Bâ’, tâ’, thâ’ : le même dessin. Un point dessous, deux points dessus, trois points dessus, et la lettre n’est plus la même.')}
            </p>
            <p>
              {fr(
                'Quinze lettres sur vingt-huit portent des points. Sur nos feuilles, chaque nombre a sa couleur : ocre pour un, terre cuite pour deux, bleu pour trois.',
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="sonsT">
        <div className="sec-head">
          <h2 id="sonsT">Les sons que le français n’a pas</h2>
        </div>
        <p className="sub sec-sub">Ces descriptions aident à commencer. Rien ne remplace l’oreille : écoutez quelqu’un qui parle arabe.</p>
        <div className="dl mots sons">
          {LETTERS.filter((l) => l.hard).map((l) => (
            <p key={l.ar}>
              <b>
                {l.name}{' '}
                <span className="ar" lang="ar">
                  {l.ar}
                </span>
                <span className="sr"> : </span>
              </b>{' '}
              <span className="tx">{fr(l.sound)}</span>
            </p>
          ))}
        </div>
      </section>

      <section className="sec" aria-labelledby="motsT">
        <div className="sec-head">
          <h2 id="motsT">28 lettres, 28 mots</h2>
        </div>
        <p className="sub sec-sub">Un mot pour retenir chaque lettre. Plusieurs sont devenus des affiches.</p>
        <ul className="lettres-mots">
          {LETTERS.map((l) => (
            <li key={l.ar}>
              <span className="ar" lang="ar">
                {l.word.ar}
              </span>
              <b>{l.word.name}</b>
              <span>{fr(l.word.fr)}</span>
              {l.link && <Link href={l.link[0]}>{l.link[1]}</Link>}
            </li>
          ))}
        </ul>
      </section>

      <section className="sec tight" aria-labelledby="questionsT">
        <div className="sec-head">
          <h2 id="questionsT">Questions</h2>
        </div>
        <Faq items={QUESTIONS.map(([q, a]) => [fr(q), fr(a)])} />
        <p className="page-links">
          <Link className="lnk" href="/calligraphie-arabe">
            La calligraphie arabe, style par style
          </Link>
          <Link className="lnk" href="/calendrier-ramadan">
            Le calendrier du Ramadan à colorier
          </Link>
          <Link className="lnk" href="/ayat-al-kursi">
            Ayat al-Kursi, en arabe et en français
          </Link>
        </p>
      </section>
    </div>
  )
}
