import Link from 'next/link'
import Image from 'next/image'
import { CONTACT_EMAIL } from '@/data/site'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'À propos',
  description:
    'Hurûf veut dire « lettres » en arabe. Des tableaux de calligraphie arabe, 30 × 40 cm, cadre en bois inclus, imprimés chez un imprimeur professionnel. Livraison offerte.',
  path: '/a-propos',
})

/* Page courte : uniquement des faits vrais (pas de date, pas d'histoire, pas de chiffres). */
export default function AProposPage() {
  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>À propos</h1>
        <p className="sub">Hurûf veut dire « lettres » en arabe.</p>
      </div>

      <div className="about">
        <div className="prose">
          <h2>Des mots en calligraphie arabe</h2>
          <p>
            Hurûf Paris vend des tableaux de calligraphie arabe pour la maison. Chaque tableau porte un mot ou une expression : Sabr, la
            patience. Hubb, l’amour. Salam, la paix. Chaque fiche donne le mot en arabe, sa transcription et son sens.
          </p>

          <h2>Le tableau</h2>
          <p>
            Format 30 × 40 cm, cadre en bois inclus, en noyer ou en bois naturel. Le tableau est imprimé en haute
            définition chez un imprimeur professionnel, puis mis dans son cadre. Il arrive prêt à accrocher.
          </p>

          <h2>Livraison et retour</h2>
          <p>
            Expédition sous 3 à 5 jours ouvrés. Livraison offerte en France, en Belgique, en Suisse, au Luxembourg et à
            Monaco. Vous avez 14 jours après la réception pour nous retourner un tableau.
          </p>

          <h2>Nous écrire</h2>
          <p>
            Une question sur un tableau ou sur une commande : <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>,
            ou la page <Link href="/contact">Nous écrire</Link>.
          </p>

          <p className="page-links">
            <Link className="btn" href="/boutique">
              Voir les tableaux
            </Link>
          </p>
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
    </div>
  )
}
