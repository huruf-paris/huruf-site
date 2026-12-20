import ShopView from '@/components/ShopView'
import { PaintingsGuide } from '@/components/guide/ShopGuide'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Tableaux islam avec cadre, calligraphie arabe',
  description:
    'Tableaux islam pour le salon, l’entrée ou la chambre : Sabr, Salam, Bismillah, Allahu Akbar en calligraphie arabe, cadre en bois inclus. Livraison offerte en Europe.',
  path: '/boutique',
})

export default function BoutiquePage() {
  return (
    <>
      <ShopView initial="tous" />
      <PaintingsGuide />
    </>
  )
}
