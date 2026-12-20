import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PAPER, getAffiche, postersOf, selection, shownAffiches, startPrice } from '@/data/affiches'
import { FORMATS, formatsOf, hrefOf, priceOf, type Product } from '@/data/products'
import { eur, plain } from '@/lib/format'
import { crumbs, fitSentences, offerTerms } from '@/lib/productLd'
import { pageMeta, SITE_NAME, SITE_URL } from '@/lib/seo'
import AffichePageClient from './AffichePageClient'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return shownAffiches().map((p) => ({ slug: p.slug }))
}

/** Nom pour Google : « Affiche Nour, la lumière », « Duo d'affiches : Hubb · Rahma » */
const fullName = (p: Product) =>
  plain(p.isBundle ? p.nameFr : `${p.nameFr}, ${p.subtitle.charAt(0).toLowerCase()}${p.subtitle.slice(1)}`)

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const p = getAffiche((await params).slug)
  if (!p) return {}
  const ending = plain(` Sans cadre, cinq tailles, dès ${eur(startPrice(p))}. Livraison offerte en Europe.`)
  return pageMeta({
    title: p.seoTitle,
    description: `${fitSentences(plain(p.description), 158 - ending.length)}${ending}`,
    path: hrefOf(p),
    image: { url: p.cover, width: 1254, height: 1254, alt: `${fullName(p)}, calligraphie arabe au mur` },
  })
}

/**
 * « Complétez votre mur » : les autres affiches, ou les autres lots, la même famille d'abord. On part de celles
 * qui suivent dans la page des affiches : chaque fiche en montre d'autres, et aucune n'est oubliée.
 */
function around(p: Product): Product[] {
  const same = (x: Product) => x.poster?.family === p.poster?.family
  const all = selection()
  const at = all.findIndex((x) => x.id === p.id)
  const list = [...all.slice(at + 1), ...all.slice(0, at)].filter((x) => Boolean(x.isBundle) === Boolean(p.isBundle))
  return [...list.filter(same), ...list.filter((x) => !same(x))].slice(0, 8)
}

export default async function AffichePage({ params }: PageProps) {
  const p = getAffiche((await params).slug)
  if (!p) notFound()

  const url = `${SITE_URL}${hrefOf(p)}`
  const now = Date.now()
  // Une offre par taille. Ni note ni avis : ceux de la boutique parlent des tableaux encadrés.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: fullName(p),
    description: plain(
      `${p.description} ${p.isBundle ? `${p.bundleSize} affiches livrées` : 'Affiche livrée'} sans cadre, sur papier photo mat 200 g, impression haute définition ${PAPER.where}.`
    ),
    material: 'Papier photo 200 g, finition mate',
    image: p.images.map((src) => `${SITE_URL}${src}`),
    sku: p.id,
    brand: { '@type': 'Brand', name: SITE_NAME },
    offers: formatsOf(p).map((f) => ({
      '@type': 'Offer',
      name: FORMATS[f],
      sku: `${p.id}-${f}`,
      priceCurrency: 'EUR',
      price: priceOf(p, now, f).toFixed(2),
      availability: 'https://schema.org/InStock',
      url,
      ...offerTerms(true),
    })),
  }

  const path = crumbs({ name: 'Affiches sans cadre', path: '/affiches' }, p)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, path]) }} />
      <AffichePageClient product={p} parts={postersOf(p)} related={around(p)} />
    </>
  )
}
