import { Metadata } from 'next'
import Link from 'next/link'
import Button from '@/components/Button'

// Les commandes sur mesure sont arrêtées. L'ancien formulaire reste dans
// ./SurMesureClient.tsx si le service reprend un jour.
export const metadata: Metadata = {
  title: 'Commande sur mesure — service arrêté',
  description:
    'Hurûf Paris ne prend plus de commandes sur mesure. Découvrez notre collection de tableaux de calligraphie arabe encadrés.',
  alternates: { canonical: '/sur-mesure' },
  openGraph: {
    title: 'Commande sur mesure — Hurûf Paris',
    description: 'Nous ne prenons plus de commandes sur mesure. Découvrez notre collection.',
    url: 'https://www.huruf-paris.fr/sur-mesure',
    siteName: 'Hurûf Paris',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function SurMesurePage() {
  return (
    <div className="min-h-screen bg-night pt-40 pb-20">
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <p className="font-cormorant text-gold/50 text-xs tracking-[0.4em] uppercase mb-4">
          Commande sur mesure
        </p>
        <h1 className="font-playfair text-pearl text-3xl md:text-5xl font-light leading-tight mb-6">
          Nous ne prenons plus de commandes sur mesure
        </h1>
        <div className="w-12 h-px bg-gold/30 mx-auto mb-8" />
        <p className="font-cormorant text-pearl/65 text-xl italic leading-relaxed mb-10">
          Toute notre collection reste disponible, encadrée au format 30 × 40 cm et prête à accrocher.
        </p>
        <Link href="/boutique">
          <Button variant="primary" size="lg">
            Découvrir la collection
          </Button>
        </Link>
      </div>
    </div>
  )
}
