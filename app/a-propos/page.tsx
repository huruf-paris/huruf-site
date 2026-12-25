import Link from 'next/link'
import Image from '@/components/Img'
import { PAPER, lowestAffiche, shownAffiches } from '@/data/affiches'
import { listedProducts, lowestPrice } from '@/data/products'
import { CONTACT_EMAIL } from '@/data/site'
import { SHIP_SENTENCE } from '@/lib/dates'
import { eur, fr } from '@/lib/format'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'À propos',
  description:
    'Hurûf Paris vend de la calligraphie arabe : des tableaux livrés dans leur cadre en bois, et des affiches sans cadre en cinq tailles. Dessins, impression, livraison.',
  path: '/a-propos',
})

/* Page courte : uniquement des faits vrais, comptés dans le catalogue (pas de date, pas d'histoire). */
export default function AProposPage() {
  const posters = shownAffiches()
  const lots = posters.filter((p) => p.isBundle).length
  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>À propos</h1>
        <p className="sub">Hurûf veut dire «&nbsp;lettres&nbsp;» en arabe.</p>
      </div>

      <div className="about">
        <div className="prose">
          <h2>Une boutique de calligraphie arabe</h2>
          <p>
            {fr(
              `Hurûf Paris vend deux choses : des tableaux de 30 × 40 cm, livrés dans leur cadre en bois, et des affiches sans cadre, en cinq tailles. Il y a aujourd’hui ${listedProducts().length} tableaux et lots encadrés, ${posters.length - lots} affiches et ${lots} lots d’affiches.`
            )}
          </p>
          <p>
            {fr(
              'Chaque pièce porte un mot ou une phrase : Sabr, la patience. Hubb, l’amour. Nour, la lumière. Alhamdulillah, la louange est à Allah. La fiche donne le mot en arabe, comment il se lit et ce qu’il veut dire.'
            )}
          </p>

          <h2>Les dessins</h2>
          <p>
            Chaque mot a son dessin, fait chez Hurûf. Quand une image vient d’ailleurs, un fruit peint il y a environ un siècle ou un tissu de musée, la fiche le dit.
            Les versets sont comparés au texte du Coran, lettre par lettre.
          </p>

          <h2>L’impression</h2>
          <p>
            {fr(
              `Les tableaux sont imprimés en haute définition chez un imprimeur professionnel, puis mis dans leur cadre, en noyer ou en bois naturel. Ils arrivent prêts à accrocher. Les affiches sont imprimées à la commande, ${PAPER.where}, sur un papier photo de 200 g à la finition mate.`
            )}
          </p>

          <h2>Prix, livraison et retour</h2>
          <p>
            En temps normal, un tableau encadré coûte {eur(lowestPrice(Date.now()))} au moins, et une affiche {eur(lowestAffiche())}. {SHIP_SENTENCE} La livraison est offerte en
            Europe. Vous avez 14 jours après la réception pour nous retourner votre commande.
          </p>

          <h2>Nous écrire</h2>
          <p>
            Une question sur un tableau ou sur une commande : <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, ou la page <Link href="/contact">Nous écrire</Link>.
          </p>

          <p className="page-links">
            <Link className="btn" href="/boutique">
              Voir les tableaux
            </Link>
            <Link className="btn ghost" href="/affiches">
              Voir les affiches
            </Link>
          </p>
        </div>
        <div className="about-fig">
          <Image src="/images/products/hulm.png" alt="Le tableau Hulm dans son cadre en bois" fill sizes="(max-width: 899px) 100vw, 480px" />
        </div>
      </div>
    </div>
  )
}
