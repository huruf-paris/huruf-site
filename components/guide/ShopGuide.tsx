import Link from 'next/link'
import Faq from '../Faq'
import { FORMATS, type Format } from '@/data/products'
import { fr } from '@/lib/format'

/** Sous la grille des tableaux et sous celle des affiches : de quoi choisir, pour qui hésite encore. Des conseils, pas de la réclame. */

const PLACE = 'On évite les toilettes et la salle de bains. Ailleurs, on le place en hauteur, dans un endroit propre. Dans un coin de prière, mettez-le plutôt sur le côté que juste devant soi.'

const PAINTINGS: [string, React.ReactNode][] = [
  [
    'Au-dessus du canapé',
    <>
      Un <Link href="/boutique/lots">trio</Link>. {fr('Il occupe un peu plus d’un mètre. Un seul tableau de 30 × 40 cm y paraît petit. ')}
      <Link href="/tableau-salon">Voir les largeurs pour un salon</Link>
    </>,
  ],
  ['Dans l’entrée', 'Un seul mot, à hauteur des yeux. Salam, la paix, se lit en ouvrant la porte. Sabr, la patience, se lit en partant.'],
  [
    'Dans une chambre',
    <>
      Hubb, l’amour, pour une chambre à deux. Hulm, le rêve, pour une chambre d’enfant ou un bureau.{' '}
      <Link href="/tableau-chambre">Choisir pour une chambre</Link>
    </>,
  ],
  ['Noyer ou bois naturel', 'Le noyer est brun et veiné, il va avec des meubles foncés. Le bois naturel est clair et blond. Même prix.'],
  ['Doré ou aquarelle', 'Le doré attire l’œil dans une pièce sobre. Les tons d’aquarelle se fondent dans un salon clair.'],
  [
    'Pour offrir',
    <>
      Partez de la personne : <Link href="/idees-cadeaux/mariage">un mariage</Link>, <Link href="/idees-cadeaux/naissance">une naissance</Link>,{' '}
      <Link href="/idees-cadeaux/parents">vos parents</Link>, <Link href="/idees-cadeaux/omra">un retour de Omra</Link>.
    </>,
  ],
]

const PAINTINGS_FAQ: [string, string][] = [
  [
    'Que veulent dire les mots ?',
    'Sabr : la patience. Hubb : l’amour. Hulm : le rêve. Salam : la paix. Chukr : la gratitude. Bismillah : au nom de Dieu. Subhanallah : gloire à Dieu. Allahu Akbar : Dieu est le plus grand.',
  ],
  ['Où accrocher un tableau islam avec le nom de Dieu ?', PLACE],
  [
    'Un tableau arabe est-il forcément religieux ?',
    'Non. Hubb, Hulm et Salam sont des mots de tous les jours. Bismillah, Subhanallah et Allahu Akbar parlent de Dieu. Les uns et les autres vont dans un salon oriental comme dans un intérieur moderne.',
  ],
]

const LOTS: [string, string][] = [
  ['La place qu’il faut', 'Un trio occupe un peu plus d’un mètre, un duo environ 75 cm, avec 5 cm entre deux cadres.'],
  ['La hauteur', 'Le milieu des tableaux à 1,50 m du sol environ. Au-dessus d’un canapé, laissez 15 à 20 cm entre le dossier et les cadres.'],
  ['Dans quel ordre', 'Celui que vous aimez : chaque tableau se lit seul. Pour suivre le sens de l’arabe, le premier mot va à droite.'],
  ['Pour qu’ils soient droits', 'Posez-les d’abord par terre. Plantez le clou du milieu, puis reportez la même distance de chaque côté, à la même hauteur.'],
]

const LOTS_FAQ: [string, string][] = [
  ['Un triptyque, c’est quoi ?', 'Trois tableaux faits pour aller ensemble : le même format, les mêmes couleurs, le même cadre. Ici, chacun porte son mot.'],
  ['Peut-on les séparer plus tard ?', 'Oui. Au prochain déménagement, deux vont au salon et un dans l’entrée : chaque mot se suffit.'],
]

const SIZES: [Format, string, string][] = [
  ['21x30', 'A4', 'Sur une étagère ou un bureau, dans un petit cadre posé.'],
  ['30x42', 'A3', 'Une entrée, un couloir, un mur entre deux portes.'],
  ['40x50', '', 'Au-dessus d’une commode ou d’un bureau.'],
  ['50x70', '', 'Au-dessus d’un canapé ou d’un lit. On la voit dès que l’on entre.'],
  ['61x91', '', 'Un grand mur vide, à elle seule.'],
]

const POSTERS_FAQ: [string, string][] = [
  [
    'Affiche ou tableau encadré ?',
    'L’affiche, si vous avez déjà un cadre ou si vous voulez une grande taille. Le tableau encadré, si vous voulez ouvrir le colis et l’accrocher : il fait 30 × 40 cm, dans son cadre en bois.',
  ],
  [
    'Que veulent dire les mots ?',
    'Sabr : la patience. Chukr : la gratitude. Hubb : l’amour. Rahma : la miséricorde. Nour : la lumière. Tawakkul : la confiance en Dieu. Yusr : la facilité. Tawfiq : la réussite que l’on demande à Dieu. Dou’a : l’invocation. Darna : chez nous. Ahlan wa sahlan : bienvenue.',
  ],
  ['Où accrocher une affiche islam qui porte un verset ?', PLACE],
]

export function PaintingsGuide() {
  return (
    <section className="sec shop-guide" aria-labelledby="choisirT">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="choisirT">Bien choisir un tableau islam</h2>
        </div>
        <dl className="tips">
          {PAINTINGS.map(([t, d]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
        <Faq items={PAINTINGS_FAQ.map(([q, a]) => [fr(q), fr(a)])} />
      </div>
    </section>
  )
}

export function LotsGuide() {
  return (
    <section className="sec shop-guide" aria-labelledby="triosT">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="triosT">Bien accrocher un triptyque</h2>
        </div>
        <dl className="tips">
          {LOTS.map(([t, d]) => (
            <div key={t}>
              <dt>{fr(t)}</dt>
              <dd>{fr(d)}</dd>
            </div>
          ))}
        </dl>
        <Faq items={LOTS_FAQ.map(([q, a]) => [fr(q), fr(a)])} />
        <p className="page-links">
          <Link className="lnk" href="/tableau-salon">
            Un tableau pour le salon
          </Link>
          <Link className="lnk" href="/tableau-chambre">
            Un tableau pour la chambre
          </Link>
        </p>
      </div>
    </section>
  )
}

export function PostersGuide() {
  return (
    <section className="sec shop-guide" aria-labelledby="taillesT">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="taillesT">Quelle taille d’affiche islam choisir&nbsp;?</h2>
        </div>
        <div className="dl">
          {SIZES.map(([f, paper, text]) => (
            <p key={f}>
              <b>
                {fr(FORMATS[f])}
                {paper && ` (${paper})`}
                <span className="sr"> : </span>
              </b>{' '}
              {text}
            </p>
          ))}
        </div>
        <Faq items={POSTERS_FAQ.map(([q, a]) => [fr(q), fr(a)])} />
      </div>
    </section>
  )
}
