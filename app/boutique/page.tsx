import { Metadata } from 'next'
import BoutiqueClient from './BoutiqueClient'

export const metadata: Metadata = {
  title: 'Boutique — Tableaux de Calligraphie Arabe Encadrés',
  description:
    "Découvrez notre collection de tableaux de calligraphie arabe : Salam, Sabr, Hubb, Subhanallah, Allahu Akbar. Imprimés sur papier d'art, encadrés, livrés en France. Livraison offerte.",
  keywords: [
    'boutique calligraphie arabe',
    'tableau islamique encadré',
    'acheter tableau arabe',
    'décoration islamique Paris',
    'Salam Sabr Hubb tableau',
    'calligraphie arabe encadrée',
  ],
  alternates: { canonical: '/boutique' },
  openGraph: {
    title: 'Boutique Hurûf Paris — Calligraphie Arabe Encadrée',
    description: "Collection de tableaux de calligraphie arabe imprimés sur papier d'art et encadrés. Livraison offerte en France.",
    url: 'https://www.huruf-paris.fr/boutique',
    siteName: 'Hurûf Paris',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function BoutiquePage() {
  return <BoutiqueClient />
}
