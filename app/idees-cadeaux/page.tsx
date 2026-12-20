import Link from 'next/link'
import Faq from '@/components/Faq'
import GiftList from '@/components/GiftList'
import { REVIEWS } from '@/data/site'
import { shipDays } from '@/lib/dates'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Idées cadeaux en calligraphie arabe',
  description:
    'Mariage, naissance, nouvelle maison, Ramadan et Aïd, parents : un mot en calligraphie arabe pour chacun. Tableaux 30 × 40 cm, cadre inclus, dès 34,99 €.',
  path: '/idees-cadeaux',
})

const QUESTIONS: [string, string][] = [
  [
    'Le colis peut-il partir directement chez la personne ?',
    'Oui. Au moment du paiement, indiquez son adresse de livraison. Nous livrons en Europe.',
  ],
  [
    'Combien de temps avant faut-il commander ?',
    `Comptez ${shipDays(false)} avant l’expédition d’un tableau, puis 3 à 5 jours ouvrés de transport en France. Pour une date précise, commandez deux semaines avant.`,
  ],
  [
    'Noyer ou bois naturel ?',
    'Le noyer est brun et veiné, le bois naturel est clair et blond. Les deux sont au même prix. Si vous hésitez, prenez la teinte des meubles de la pièce.',
  ],
]

export default function IdeesCadeauxPage() {
  // Un vrai avis qui parle d'un cadeau (data/site.ts)
  const gift = REVIEWS.find((r) => /cadeau/i.test(r.q))
  return (
    <div className="view">
      <div className="wrap">
        <div className="shop-top">
          <div>
            <h1>Idées cadeaux</h1>
            <p className="sub">Choisissez la personne, nous vous montrons le mot.</p>
          </div>
        </div>
        <GiftList />
        <section className="sec">
          <div className="sec-head">
            <h2>Avant d’offrir</h2>
          </div>
          {gift && (
            <figure className="rev gift-rev">
              <q>{gift.q}</q>
              <figcaption className="who">
                <span>
                  <b>{gift.a}</b> · {gift.d}
                </span>
              </figcaption>
            </figure>
          )}
          <Faq items={QUESTIONS} />
          <p className="all-q">
            <Link className="lnk" href="/boutique">
              Voir tous les tableaux
            </Link>
          </p>
        </section>
      </div>
    </div>
  )
}
