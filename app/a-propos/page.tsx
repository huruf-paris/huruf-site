import Link from 'next/link'
import Image from 'next/image'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'À propos',
  description:
    'Hurûf veut dire « lettres » en arabe. Une marque née à Paris en 2025 : des tableaux de calligraphie arabe encadrés, 30 × 40 cm, pour la maison.',
  path: '/a-propos',
})

export default function AProposPage() {
  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>À propos de Hurûf</h1>
        <p className="sub">Hurûf vient du mot arabe qui veut dire « lettres ». Tout commence par une lettre.</p>
      </div>

      <div className="about">
        <div className="prose">
          <h2>L’histoire de la marque</h2>
          <p>
            Hurûf est née d’une conviction simple : la calligraphie arabe est l’un des arts les plus raffinés du monde,
            et pourtant elle reste absente de la plupart des intérieurs. Trop souvent réservée aux mosquées ou aux
            livres, elle méritait d’entrer dans les maisons.
          </p>
          <p>
            Fondée en novembre 2025 à Paris, la marque propose des compositions de calligraphie arabe conçues
            numériquement, dans la tradition des grands styles classiques. Chaque tableau est imprimé en haute
            définition chez un imprimeur professionnel et livré dans son cadre en bois.
          </p>
          <p>
            Que vous lisiez l’arabe ou non, ces compositions parlent un langage que tout le monde comprend : la beauté
            de la lettre arabe.
          </p>

          <h2>Du dessin à votre mur</h2>
          <p>
            Chaque composition s’inspire des grands styles de la calligraphie arabe : Naskh, Thuluth, Diwani, Riqa’a.
            Un travail de formes, de proportions et d’équilibre, fidèle à cette tradition.
          </p>
          <p>
            Une fois terminée, la composition est imprimée en haute définition chez un imprimeur professionnel, puis
            mise dans son cadre en bois, en noyer ou en bois naturel. Le tableau est expédié sous 3 à 5 jours ouvrés,
            avec la livraison offerte.
          </p>
          <div className="stats">
            <p>
              <b>9</b>
              <span>compositions</span>
            </p>
            <p>
              <b>30 × 40</b>
              <span>cm, format unique</span>
            </p>
            <p>
              <b>100 %</b>
              <span>cadre inclus</span>
            </p>
          </div>
        </div>
        <div className="about-fig">
          <Image
            src="/images/studio/s/hulm-matin.webp"
            alt="Le tableau Hulm dans son cadre en bois naturel"
            fill
            sizes="(max-width: 899px) 100vw, 480px"
          />
        </div>
      </div>

      <div className="prose">
        <h2>L’art de la calligraphie arabe</h2>
        <div className="cols2">
          <div>
            <h3>Une histoire de 14 siècles</h3>
            <p>
              La calligraphie arabe naît avec l’islam au VIIe siècle. Elle devient vite l’art majeur du monde
              islamique, sur les mosquées, les manuscrits et les palais. Les maîtres calligraphes comptaient parmi les
              plus grands artistes de leur époque.
            </p>
          </div>
          <div>
            <h3>Six grands styles</h3>
            <p>
              Kufique, Naskh, Thuluth, Diwani, Riqa’a, Nasta’liq. Chaque style a ses règles, ses proportions et son
              caractère. En maîtriser un seul demande des années de pratique avec la plume de roseau.
            </p>
          </div>
        </div>

        <h2>Notre parcours</h2>
        <ul className="timeline">
          <li>
            <b>2025</b>
            <span>Fondation de Hurûf à Paris.</span>
          </li>
          <li>
            <b>2025</b>
            <span>Première collection : des tableaux de calligraphie arabe encadrés.</span>
          </li>
          <li>
            <b>2026</b>
            <span>Ouverture de la boutique en ligne huruf-paris.fr.</span>
          </li>
        </ul>

        <p className="page-links">
          <Link className="btn" href="/boutique">
            Voir les tableaux
          </Link>
        </p>
      </div>
    </div>
  )
}
