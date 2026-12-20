import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import Promises from '@/components/Promises'
import { homeProducts, listedProducts } from '@/data/products'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Tableaux sur mesure',
  description:
    'Nous ne faisons plus de tableaux sur mesure. Voici nos tableaux de calligraphie arabe, 30 × 40 cm, cadre en bois inclus et livraison offerte en Europe.',
  path: '/sur-mesure',
})

export default function SurMesurePage() {
  const extra = listedProducts().filter((p) => p.id === 'salam' || p.id === 'bismillah-dore')
  const six = [...homeProducts(), ...extra].slice(0, 6)
  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>Tableaux sur mesure</h1>
        <p className="sub">Nous ne faisons plus de sur-mesure. Voici nos tableaux, cadre inclus.</p>
      </div>
      <div className="grid" style={{ marginTop: 22 }}>
        {six.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <div className="more">
        <Link className="btn ghost" href="/boutique">
          Voir tous les tableaux
        </Link>
      </div>
      <Promises />
    </div>
  )
}
