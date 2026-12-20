import ShopView from '@/components/ShopView'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Lots de tableaux de calligraphie arabe',
  description:
    'Duos et trios de tableaux de calligraphie arabe assortis, 30 × 40 cm, cadres en bois inclus. Remise dès 2 articles, sans code. Livraison offerte en Europe.',
  path: '/boutique/lots',
})

export default function LotsPage() {
  return <ShopView initial="lot" />
}
