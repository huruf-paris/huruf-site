import ShopView from '@/components/ShopView'
import { LotsGuide } from '@/components/guide/ShopGuide'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Tableau triptyque ou duo, calligraphie arabe encadrée',
  description:
    'Triptyques et duos de calligraphie arabe assortis, 30 × 40 cm, cadres en bois inclus. La largeur à prévoir, dans quel ordre les accrocher. Livraison offerte en Europe.',
  path: '/boutique/lots',
})

export default function LotsPage() {
  return (
    <>
      <ShopView initial="lot" />
      <LotsGuide />
    </>
  )
}
