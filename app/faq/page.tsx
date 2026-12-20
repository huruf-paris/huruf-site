import Link from 'next/link'
import Faq from '@/components/Faq'
import { pageMeta } from '@/lib/seo'
import { CONTACT_EMAIL } from '@/data/site'
import { PAPER } from '@/data/affiches'
import { SHIP_SENTENCE } from '@/lib/dates'

export const metadata = pageMeta({
  title: 'Questions sur nos tableaux et nos affiches',
  description:
    'Cadre, tailles, livraison offerte en Europe, délais, retour sous 14 jours, remise dès 2 articles : les réponses à vos questions.',
  path: '/faq',
})

type QA = [string, string | string[]]

/** Une seule source pour la page et pour les données lues par les moteurs de recherche. */
const FAQ: { id: string; title: string; items: QA[] }[] = [
  {
    id: 'tableaux',
    title: 'Les tableaux',
    items: [
      [
        'Comment sont faits vos tableaux ?',
        'Ce sont des compositions de calligraphie arabe conçues numériquement, dans l’esprit des grands styles classiques (Naskh, Thuluth, Diwani). Elles sont imprimées en haute définition chez un imprimeur professionnel, puis livrées dans leur cadre en bois.',
      ],
      ['Quel est le format des tableaux ?', 'Tous nos tableaux encadrés font 30 × 40 cm. Les lots réunissent 2 ou 3 tableaux de ce format. Nos affiches sans cadre existent en cinq tailles.'],
      [
        'Le cadre est-il inclus dans le prix ?',
        'Oui. Chaque tableau arrive dans son cadre en bois. Vous choisissez la teinte : noyer ou bois naturel, au même prix.',
      ],
      ['Le tableau est-il prêt à accrocher ?', 'Oui. Il arrive encadré, avec son attache.'],
      [
        'Quels styles de calligraphie inspirent vos compositions ?',
        'Les grands styles classiques : le Naskh (lisible et élégant), le Thuluth (monumental), le Diwani (fluide et orné) et le Riqa’a (simple et naturel). Le style est choisi selon le mot.',
      ],
    ],
  },
  {
    id: 'affiches',
    title: 'Les affiches sans cadre',
    items: [
      [
        'Vos affiches sont-elles vendues avec un cadre ?',
        'Non. Vous recevez l’affiche seule. Les cadres que l’on voit sur les photos donnent une idée, ils ne sont pas fournis. Pour un cadre déjà monté, prêt à accrocher, regardez nos tableaux encadrés.',
      ],
      [
        'Quelles sont les tailles des affiches ?',
        'Il y en a cinq : 21 × 30 cm (A4), 30 × 42 cm (A3), 40 × 50 cm, 50 × 70 cm et 61 × 91 cm.',
      ],
      [
        'Sur quel papier sont-elles imprimées ?',
        `Sur un papier photo épais de 200 g, en haute définition, ${PAPER.where}. La finition est mate, sans reflets : un film protège l’affiche des rayures et des frottements.`,
      ],
      [
        'Quel cadre acheter pour mon affiche ?',
        'Un cadre de la même taille que l’affiche. Les cinq tailles sont courantes en magasin : il n’y a rien à découper. Un cadre 30 × 40 est trop petit de 2 cm pour une affiche 30 × 42.',
      ],
      [
        'D’où viennent les dessins ?',
        'Ils sont à nous : chaque mot a son dessin, fait chez Hurûf. Il y a deux exceptions, écrites sur les fiches. Les fruits du Coran viennent d’aquarelles botaniques d’il y a environ un siècle. Et Ahlan wa sahlan réunit les photos de sept tissus anciens d’un musée. Tous sont dans le domaine public.',
      ],
    ],
  },
  {
    id: 'commande',
    title: 'Commande et paiement',
    items: [
      [
        'Quels moyens de paiement acceptez-vous ?',
        'Toutes les cartes bancaires (Visa, Mastercard, American Express), sur la page de paiement sécurisé de Stripe. Vos données bancaires ne passent jamais par nos serveurs.',
      ],
      [
        'Comment marche la remise ?',
        'Toute l’année, 10 % sont retirés du total dès 2 articles, tableaux ou affiches, sans code. Pendant une offre sur les tableaux encadrés, leur remise commence dès le premier : les taux et la date de fin sont écrits en haut du site. Les affiches gardent leurs 10 % dès 2 articles. Un lot compte pour un article.',
      ],
      [
        'Quels tableaux vont ensemble ?',
        'Sur chaque fiche, nous montrons le tableau qui va avec, et le prix des deux. Les duos et les trios sont aussi réunis dans la page des lots.',
      ],
      [
        'Et le code HURUF10 ?',
        'Il donne −10 % sur votre première commande, à saisir au moment du paiement. Il ne s’ajoute pas à une remise automatique : pendant une offre, la remise est déjà déduite et le code n’est pas demandé.',
      ],
      [
        'Puis-je annuler ou modifier ma commande ?',
        'Vous pouvez annuler ou modifier votre commande dans les 24 heures qui suivent l’achat, en nous écrivant par email. Au-delà, si le tableau est déjà en préparation, l’annulation n’est plus possible.',
      ],
      [
        'Est-il possible de commander un tableau personnalisé ?',
        'Nous ne réalisons plus de créations sur mesure. Tous nos mots sont réunis dans la page « Trouver un mot », en bas du site : tapez le vôtre, vous verrez tout de suite s’il existe.',
      ],
    ],
  },
  {
    id: 'livraison',
    title: 'Livraison',
    items: [
      [
        'Dans quels pays livrez-vous ?',
        [
          'En Europe : dans tous les pays de l’Union européenne, en Suisse et à Monaco. La livraison y est offerte.',
          'Nous ne livrons pas : l’Albanie, l’Andorre, la Biélorussie, la Bosnie-Herzégovine, l’Islande, le Kosovo, le Liechtenstein, la Macédoine du Nord, la Moldavie, le Monténégro, la Norvège, le Royaume-Uni, la Russie, Saint-Marin, la Serbie, la Turquie, l’Ukraine, l’outre-mer, ni les pays hors d’Europe. Un doute ? Écrivez-nous avant de commander.',
        ],
      ],
      [
        'Quel est le délai de livraison ?',
        `${SHIP_SENTENCE} Le transport prend ensuite 3 à 5 jours ouvrés en France, et jusqu’à 8 jours ailleurs en Europe. Vous recevez un email avec le numéro de suivi dès l’envoi.`,
      ],
      ['La livraison est-elle offerte ?', 'Oui, partout où nous livrons, sans minimum d’achat.'],
      [
        'Le colis peut-il partir directement chez la personne à qui je l’offre ?',
        'Oui. Au moment du paiement, indiquez son adresse de livraison.',
      ],
    ],
  },
  {
    id: 'retours',
    title: 'Retours et garanties',
    items: [
      [
        'Puis-je retourner un tableau ou une affiche ?',
        'Oui. Vous avez 14 jours après réception pour nous retourner votre commande, dans son emballage d’origine et en parfait état. Les frais de retour sont à votre charge. Le remboursement est fait sous 5 jours ouvrés après réception du retour.',
      ],
      [
        'Que faire si ma commande arrive abîmée ?',
        'Écrivez-nous dans les 48 heures avec des photos du colis et du tableau, ou de l’affiche : nous vous en envoyons un autre exemplaire, sans frais.',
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
