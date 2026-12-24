import Image from '@/components/Img'
import Link from 'next/link'
import Faq from '@/components/Faq'
import Icon from '@/components/Icon'
import ShareButton from '@/components/ShareButton'
import PosterCard from '@/components/affiches/PosterCard'
import Dessin from '@/components/guide/Dessin'
import { getAffiche } from '@/data/affiches'
import { CALLI, sabr, second, STYLES, WIDE, WORDS } from '@/data/calligraphie'
import { fr } from '@/lib/format'
import { pageMeta, trail } from '@/lib/seo'

const IMG = '/images/calligraphie-arabe'
const FILE = '/telechargements/calligraphie-arabe'

export const metadata = pageMeta({
  title: 'Calligraphie arabe : 7 styles et des mots à imprimer',
  absoluteTitle: true,
  description:
    'Koufi, naskh, thuluth, diwani, ruq’a, nastaliq, maghribi : le même mot dans sept styles pour apprendre à les reconnaître, et des mots à imprimer.',
  path: CALLI,
  image: { url: `${IMG}/partage.jpg`, width: 1200, height: 630, alt: 'Le mot Sabr, la patience, dans sept styles de calligraphie arabe' },
})

/** Ce que les points deviennent dans nos dessins : la photo de l'affiche, et la phrase de sa fiche */
const DOTS: [string, string][] = [
  ['nour', 'La première lettre de Nour porte un point. Ici, c’est un soleil qui se lève.'],
  ['rahma', 'Il pleut sur toute l’affiche. Les deux points du mot sont les deux dernières gouttes.'],
  ['chukr', 'La première lettre de Chukr porte trois points. Ici, ce sont trois fleurs.'],
]

const QUESTIONS: [string, string][] = [
  [
    'Quel style choisir pour offrir ?',
    'Pour un mot facile à lire, le naskh. Pour une maison où l’on aime le Maghreb, le maghribi. Mais on retient d’abord le mot : la patience, l’amour, la paix. Choisissez-le pour la personne, le style vient après.',
  ],
  [
    'Est-ce difficile à apprendre ?',
    'Repasser un mot simple, non : nos feuilles sont faites pour ça. Pour aller plus loin, trouvez quelqu’un qui enseigne : la position de la main et du calame s’apprend en regardant faire.',
  ],
  [
    'Avec quoi écrit-on ?',
    'Avec un calame, un roseau taillé en biais, et de l’encre. Le biais donne les traits larges et les traits fins. Pour s’amuser, un feutre à bout plat suffit.',
  ],
  [
    'Faut-il savoir lire l’arabe pour en accrocher chez soi ?',
    'Non, mais il vaut mieux savoir ce qui est écrit. Demandez toujours le mot, son sens et sa lecture : c’est écrit sur chacune de nos fiches.',
  ],
  [
    'Les feuilles sont vraiment gratuites ?',
    'Oui. Elles s’ouvrent tout de suite, nous ne demandons ni compte ni e-mail. Imprimez-les autant de fois que vous voulez, pour vous ou pour une classe. Merci de ne pas les vendre.',
  ],
]

const Away = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener">
    {children}
  </a>
)

export default function CalligraphiePage() {
  const posters = ['sabr', 'hubb', 'nour', 'ayat-al-kursi', 'ahlan-wa-sahlan', 'grenade'].flatMap((slug) => getAffiche(slug) ?? [])
  return (
    <div className="wrap page guide calli">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trail({ name: 'Calligraphie arabe', path: CALLI })) }} />
      <div className="calli-top">
        <h1>
          La calligraphie arabe, <span className="bloc">style par style</span>
        </h1>
        <p className="sub">{fr('Le même mot, sept écritures. C’est Sabr, la patience. Choisissez un style pour apprendre à le reconnaître.')}</p>
      </div>

      {/* La planche : le même mot sept fois, sur la même feuille */}
      <ul className="wall">
        {STYLES.map((s) => (
          <li key={s.id} className={s.id === 'koufi' ? 'wide' : undefined}>
            <a href={`#${s.id}`}>
              <Dessin
                src={s.id === 'koufi' ? WIDE : sabr(s)}
                height={s.id === 'koufi' ? 450 : 900}
                alt={`Le mot Sabr, la patience, en calligraphie arabe de style ${s.name.toLowerCase()}`}
                sizes={s.id === 'koufi' ? '(max-width: 899px) 100vw, 560px' : '(max-width: 899px) 50vw, 280px'}
                eager
              />
              <span>{s.name}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="page-links">
        <a className="lnk" href="#feuilles">
          Les mots à imprimer
        </a>
        <Link className="lnk" href="/alphabet-arabe">
          L’alphabet arabe, à imprimer
        </Link>
      </p>

      <section className="sec" aria-labelledby="stylesT">
        <div className="sec-head">
          <h2 id="stylesT">Reconnaître les sept styles</h2>
        </div>
        {STYLES.map((s) => {
          const poster = s.ours && getAffiche(s.ours.links[0][0].slice('/affiches/'.length))
          return (
            <article className="style" id={s.id} key={s.id}>
              <h3>
                {s.the} <small>{s.tag}</small>
              </h3>
              <div className="frise">
                <figure>
                  <Dessin
                    src={second(s)}
                    alt={`${s.word.name}, ${s.word.fr}, écrit en ${s.name.toLowerCase()}`}
                    sizes="(max-width: 899px) 310px, 460px"
                  />
                  <figcaption>
                    {s.word.name}, {s.word.fr}
                  </figcaption>
                </figure>
                {poster && (
                  <figure style={{ '--r': 1 } as React.CSSProperties}>
                    <Link href={`/affiches/${poster.slug}`} tabIndex={-1} aria-hidden="true">
                      <Image src={poster.cover} alt="" width={1254} height={1254} sizes="(max-width: 899px) 232px, 360px" />
                    </Link>
                    <figcaption>
                      Chez nous : <Link href={`/affiches/${poster.slug}`}>{poster.name}</Link>, affiche sans cadre
                    </figcaption>
                  </figure>
                )}
                {s.museum && (
                  <figure style={{ '--r': s.museum.width / s.museum.height } as React.CSSProperties}>
                    <Dessin
                      src={s.museum.src}
                      width={s.museum.width}
                      height={s.museum.height}
                      alt={s.museum.alt}
                      sizes="(max-width: 899px) 330px, 460px"
                    />
                    <figcaption>
                      {s.museum.what}. <Away href={s.museum.url}>{s.museum.museum}</Away>
                    </figcaption>
                  </figure>
                )}
                <figure>
                  <Dessin src={sabr(s)} alt={`Sabr, la patience, écrit en ${s.name.toLowerCase()}`} sizes="(max-width: 899px) 310px, 460px" />
                  <figcaption>Sabr, la patience</figcaption>
                </figure>
              </div>
              <div className="style-txt">
                <p>
                  <b>On le reconnaît.</b> {fr(s.see)}
                </p>
                <p>
                  <b>On le voit.</b> {fr(s.use)}
                </p>
                {s.ours && (
                  <p>
                    {s.ours.text}{' '}
                    {s.ours.links.map(([href, label], i) => (
                      <span key={href}>
                        {i > 0 && ' et '}
                        <Link href={href}>{label}</Link>
                      </span>
                    ))}
                    .
                  </p>
                )}
              </div>
            </article>
          )
        })}
        <p className="also">
          {fr(
            'Les auteurs anciens comptaient six écritures classiques : naskh, thuluth, muhaqqaq, rayhani, riqa’ et tawqi’. Sur cette page, seuls le naskh et le thuluth en font partie. En 2021,',
          )}{' '}
          <Away href="https://ich.unesco.org/fr/RL/la-calligraphie-arabe-connaissances-comptences-et-pratiques-01718">
            l’UNESCO a inscrit la calligraphie arabe
          </Away>{' '}
          au patrimoine de l’humanité, à la demande de seize pays.
        </p>
      </section>

      <section className="sec" aria-labelledby="affichesT">
        <div className="sec-head">
          <h2 id="affichesT">Nos affiches</h2>
          <Link className="lnk" href="/affiches">
            Tout voir
          </Link>
        </div>
        <p className="sub sec-sub">Un mot, son sens, et une écriture choisie pour lui. Sans cadre, en cinq tailles.</p>
        <div className="hscroll by3">
          {posters.map((p) => (
            <PosterCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="sec" id="feuilles" aria-labelledby="feuillesT">
        <div className="sec-head">
          <h2 id="feuillesT">Des mots à imprimer, gratuits</h2>
        </div>
        <p className="sub sec-sub">Des feuilles A4, sans compte ni e-mail.</p>
        <div className="sheets">
          <figure>
            <Dessin
              className="sheet"
              src={`${IMG}/calligraphie-arabe-7-styles`}
              small={750}
              height={1697}
              alt="La feuille « Sabr, la patience » : le mot dans les sept styles de calligraphie arabe, à imprimer"
              sizes="(max-width: 899px) 78vw, 420px"
            />
            <figcaption>
              <b>Huit mots à imprimer</b> Sabr dans les sept styles, puis un mot par page. Huit pages.
              <a className="btn" href={`${FILE}-a-imprimer.pdf`} target="_blank" rel="noopener">
                <Icon name="down" />
                Ouvrir les mots
              </a>
            </figcaption>
          </figure>
          <figure>
            <Dessin
              className="sheet"
              src={`${IMG}/calligraphie-arabe-a-repasser-naskh`}
              small={750}
              height={1697}
              alt="Une feuille d’entraînement à la calligraphie arabe : le mot à regarder, à repasser, puis à écrire"
              sizes="(max-width: 899px) 78vw, 420px"
            />
            <figcaption>
              <b>Sept feuilles à repasser</b> Un style par page : regardez, repassez, puis essayez sans modèle.
              <a className="btn" href={`${FILE}-a-repasser.pdf`} target="_blank" rel="noopener">
                <Icon name="down" />
                Ouvrir les feuilles
              </a>
            </figcaption>
          </figure>
        </div>
        <h3 className="calli-h3">Les huit mots, et leur sens</h3>
        <div className="dl mots">
          {WORDS.map((w) => (
            <p key={w.name}>
              <b>
                {w.name}{' '}
                <span className="ar" lang="ar">
                  {w.ar}
                </span>
                <span className="sr"> : </span>
              </b>{' '}
              <span className="tx">
                {w.fr}
                {w.links.length > 0 && ' · '}
                {w.links.map(([href, label], i) => (
                  <span key={href}>
                    {i > 0 && ', '}
                    <Link href={href}>{label}</Link>
                  </span>
                ))}
              </span>
            </p>
          ))}
        </div>
        <ShareButton path={CALLI} text="Le même mot en sept styles de calligraphie arabe, et des feuilles à imprimer :">
          Envoyer à un proche
        </ShareButton>
      </section>

      <section className="sec" aria-labelledby="pointT">
        <div className="sec-head">
          <h2 id="pointT">Tout part d’un point</h2>
        </div>
        <div className="calli-point">
          <Dessin
            src={`${IMG}/calligraphie-arabe-alif-points`}
            alt="La lettre alif mesurée en points : un peu plus de cinq en naskh, presque sept en thuluth"
            sizes="(max-width: 899px) 100vw, 520px"
          />
          <div className="room-txt">
            <p>
              {fr(
                'Posez un calame sur le papier, appuyez : vous avez un losange. C’est le point, et c’est la règle du calligraphe. On compte la hauteur des lettres avec lui, à commencer par l’alif, un simple trait vertical.',
              )}
            </p>
            <p>
              Combien de points pour un alif ? De cinq à dix, selon les auteurs et les styles (
              <Away href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0232641">étude parue dans PLOS ONE, en anglais</Away>).
              Nous avons mesuré les deux écritures de cette page : un peu plus de cinq en naskh, presque sept en thuluth.
            </p>
          </div>
        </div>
        <h3 className="calli-h3">Et chez nous, le point fait le dessin</h3>
        <p className="also">
          {fr(
            'Chaque affiche commence par le mot. Nous regardons ses points, et nous cherchons ce qu’ils peuvent devenir. Tout est dessiné à l’ordinateur, puis imprimé en France.',
          )}
        </p>
        <div className="hscroll by3 tones">
          {DOTS.map(([slug, text]) => {
            const p = getAffiche(slug)
            return (
              p && (
                <figure key={slug}>
                  <Link href={`/affiches/${slug}`} tabIndex={-1} aria-hidden="true">
                    <Image src={p.cover} alt="" width={1254} height={1254} sizes="(max-width: 899px) 70vw, 380px" />
                  </Link>
                  <figcaption>
                    <Link href={`/affiches/${slug}`}>{p.name}</Link>
                    <small>{text}</small>
                  </figcaption>
                </figure>
              )
            )
          })}
        </div>
      </section>

      <section className="sec tight" aria-labelledby="questionsT">
        <div className="sec-head">
          <h2 id="questionsT">Questions</h2>
        </div>
        <Faq items={QUESTIONS.map(([q, a]) => [fr(q), fr(a)])} />
        <p className="small">
          {fr(
            'Les mots de cette page sont dessinés à l’ordinateur, à partir de lettres faites par Khaled Hosny (Raqq, Amiri), Mohammed Isam (Layla Thuluth), Abdullah Aref (Aref Ruqaa) et Borna Izadpanah (Gulzar). Le diwani vient d’Aldhabi, une lettre de Microsoft inspirée des débuts de ce style. Le maghribi et le Salam géométrique sont de nous. Pour voir la main d’un calligraphe, regardez les pages de musée.',
          )}
        </p>
        <p className="page-links">
          <Link className="lnk" href="/alphabet-arabe">
            L’alphabet arabe, à imprimer
          </Link>
          <Link className="lnk" href="/ayat-al-kursi">
            Ayat al-Kursi, en arabe et en français
          </Link>
          <Link className="lnk" href="/boutique">
            Les tableaux encadrés
          </Link>
        </p>
      </section>
    </div>
  )
}
