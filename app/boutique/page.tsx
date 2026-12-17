import ShopView from '@/components/ShopView'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Tous les tableaux de calligraphie arabe',
  description:
    'Sabr, Hubb, Hulm, Salam, Bismillah, Subhanallah, Allahu Akbar : tableaux de calligraphie arabe 30 × 40 cm, cadre en bois inclus (noyer ou naturel). Livraison offerte.',
  path: '/boutique',
})

export default function BoutiquePage() {
  return <ShopView initial="tous" />
}
