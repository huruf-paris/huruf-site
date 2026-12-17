import Link from 'next/link'
import Faq from '@/components/Faq'
import { pageMeta } from '@/lib/seo'
import { CONTACT_EMAIL } from '@/data/site'

export const metadata = pageMeta({
  title: 'Questions sur nos tableaux',
  description:
    'Cadre inclus, livraison offerte, expédition sous 3 à 5 jours ouvrés, retour sous 14 jours, remise de 10 % dès 2 articles : les réponses à vos questions.',
  path: '/faq',
})

type QA = [string, string | string[]]

/** Une seule source pour la page et pour les données lues par Google et ChatGPT. */
const FAQ: { id: string; title: string; items: QA[] }[] = [
  {
    id: 'tableaux',
    title: 'Les tableaux',
    items: [
      [
        'Comment sont faits vos tableaux ?',
        'Ce sont des compositions de calligraphie arabe conçues numériquement, dans l’esprit des grands styles classiques (Naskh, Thuluth, Diwani). Elles sont imprimées en haute définition chez un imprimeur professionnel, puis livrées dans leur cadre en bois.',
      ],
      ['Quel est le format des tableaux ?', 'Tous nos tableaux font 30 × 40 cm. Les lots réunissent 2 ou 3 tableaux de ce format.'],
      [
        'Le cadre est-il inclus dans le prix ?',
        'Oui. Chaque tableau arrive dans son cadre en bois. Vous choisissez la teinte : noyer ou bois naturel, au même prix.',
      ],
      ['Le tableau est-il prêt à accrocher ?', 'Oui. Il arrive encadré, avec son attache.'],
      [
        'Quels styles de calligraphie inspirent vos compositions ?',
        'Les grands styles classiques : le Naskh (lisible et élégant), le Thuluth (monumental), le Diwani (fluide et orné) et le Riqa’a (simple et naturel). Le style est choisi selon le mot.',
      ],
    ],
  },
  {
    id: 'commande',
    title: 'Commande et paiement',
    items: [
      [
        'Quels moyens de paiement acceptez-vous ?',
        'Toutes les cartes bancaires (Visa, Mastercard, American Express), sur la page de paiement sécurisé de Stripe. Vos données bancaires ne passent jamais par nos serveurs.',
      ],
      [
        'Comment marche la remise de 10 % ?',
        'Dès 2 articles dans le panier, 10 % sont retirés du total automatiquement, sans code. Un lot compte pour un article.',
      ],
      [
        'Et le code HURUF10 ?',
        'Il donne −10 % sur votre première commande, à saisir au moment du paiement. Il ne s’ajoute pas à la remise de 10 % dès 2 articles.',
      ],
      [
        'Puis-je annuler ou modifier ma commande ?',
        'Vous pouvez annuler ou modifier votre commande dans les 24 heures qui suivent l’achat, en nous écrivant par email. Au-delà, si le tableau est déjà en préparation, l’annulation n’est plus possible.',
      ],
      [
        'Est-il possible de commander un tableau personnalisé ?',
        'Nous ne réalisons plus de créations sur mesure. Tous les mots disponibles sont dans la boutique.',
      ],
    ],
  },
  {
    id: 'livraison',
    title: 'Livraison',
    items: [
      [
        'Dans quels pays livrez-vous ?',
        'Nous livrons en France, en Belgique, en Suisse, au Luxembourg et à Monaco. Pour une autre destination, écrivez-nous avant de commander.',
      ],
      [
        'Quel est le délai de livraison ?',
        'Comptez 3 à 5 jours ouvrés avant l’expédition, puis 3 à 5 jours ouvrés de transport. Vous recevez un email avec le numéro de suivi dès l’envoi.',
      ],
      ['La livraison est-elle offerte ?', 'Oui, sur toutes les commandes, sans minimum d’achat.'],
    ],
  },
  {
    id: 'retours',
    title: 'Retours et garanties',
    items: [
      [
        'Puis-je retourner un tableau ?',
        'Oui. Vous avez 14 jours après réception pour nous retourner votre tableau, dans son emballage d’origine et en parfait état. Les frais de retour sont à votre charge. Le remboursement est fait sous 5 jours ouvrés après réception du retour.',
      ],
      [
        'Que faire si mon tableau arrive abîmé ?',
        'Écrivez-nous dans les 48 heures avec des photos du colis et du tableau : nous vous envoyons un tableau de remplacement sans frais.',
      ],
    ],
  },
]

const flat = (a: string | string[]) => (Array.isArray(a) ? a.join(' ') : a)

export default function FAQPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.flatMap((c) =>
      c.items.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: flat(a) },
      }))
    ),
  }
  return (
    <div className="wrap page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-head">
        <h1>Questions</h1>
        <p className="sub">Tout ce qu’il faut savoir avant de commander.</p>
      </div>
      <div className="prose">
        {FAQ.map((c) => (
          <section className="faq-cat" id={c.id} key={c.id}>
            <h2>{c.title}</h2>
            <Faq items={c.items} />
          </section>
        ))}
        <p className="note-box">
          Une autre question ? Écrivez-nous à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> ou depuis la page{' '}
          <Link href="/contact">Nous écrire</Link>.
        </p>
      </div>
    </div>
  )
}
