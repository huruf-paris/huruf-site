'use client'

import Image from '@/components/Img'
import Link from 'next/link'
import { useNow } from '../NowProvider'
import Price from '../Price'
import { startPrice } from '@/data/affiches'
import { hrefOf, type Product } from '@/data/products'
import { offerAt } from '@/lib/aov'

/**
 * Une de nos affiches, montrée tôt dans une page gratuite : juste après la feuille, avant la suite du texte.
 * Sans elle, le premier produit arrivait après 5 à 10 écrans de téléphone. Toute la carte est un lien.
 * À placer en dernier dans un `.guide-top.avec-mur`.
 */
export default function AuMur({ product: p, title, children }: { product: Product; title: string; children: React.ReactNode }) {
  const { now } = useNow()
  return (
    <Link className="aumur" href={hrefOf(p)}>
      <Image src={p.cover} alt={`L’affiche ${p.nameFr} au mur`} width={384} height={384} sizes="(max-width: 899px) 120px, 168px" />
      <span>
        <b>{title}</b> <span>{children}</span>{' '}
        <span className="per">
          <Price now={startPrice(p)} hot={Boolean(offerAt(now))} from />, sans cadre
        </span>{' '}
        <span className="lnk">Voir l’affiche</span>
      </span>
    </Link>
  )
}
