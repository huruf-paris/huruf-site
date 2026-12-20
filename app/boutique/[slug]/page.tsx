import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  getProductBySlug,
  priceOf,
  products,
  relatedProducts,
  DEFAULT_FORMAT,
  FORMATS,
  type Product,
} from '@/data/products'
import { OFFER, offerAt, priceNow } from '@/lib/aov'
import { crumbs, fitSentences, offerTerms } from '@/lib/productLd'
import { pageMeta, SITE_URL, SITE_NAME } from '@/lib/seo'
import { plain } from '@/lib/format'
import ProductPageClient from './ProductPageClient'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

const price2 = (p: Product) => priceOf(p, Date.now()).toFixed(2).replace('.', ',')

/** Toutes les photos du produit, sans doublon. */
function allImages(p: Product): string[] {
  return [p.cover, ...(p.gallery?.noyer ?? []), ...(p.gallery?.naturel ?? []), ...p.images].filter(
    (src, i, a) => a.indexOf(src) === i
  )
}

/** Nom du produit pour Google : « Sabr, la patience », « Trio Chukr · Sabr · Hubb » */
const schemaName = (p: Product) =>
  p.isBundle ? p.name : `${p.name}, ${p.subtitle.charAt(0).toLowerCase()}${p.subtitle.slice(1)}`

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const p = getProductBySlug((await params).slug)
  if (!p) return {}
  const ending = p.outOfStock
    ? ` ${FORMATS[DEFAULT_FORMAT]}, épuisé pour le moment.`
    : ` ${price2(p)} €, ${FORMATS[DEFAULT_FORMAT]}, cadre inclus, livraison offerte en Europe.`
  const description = `${fitSentences(plain(p.description), 158 - ending.length)}${ending}`
  return pageMeta({
    title: p.seoTitle,
    description,
    path: `/boutique/${p.slug}`,
    image: { url: p.cover, width: 896, height: 1184, alt: `${schemaName(p)}, tableau de calligraphie arabe encadré` },
  })
}

export default async function ProductPage({ params }: PageProps) {
  const product = getProductBySlug((await params).slug)
  if (!product) notFound()

  const url = `${SITE_URL}/boutique/${product.slug}`
  // Le même prix que la fiche. Pendant une offre, le prix habituel est donné comme prix barré
  // (developers.google.com, « merchant listing », lu le 19/12/2026). La page est refaite toutes les heures.
  const now = Date.now()
  const { now: price, was } = priceNow(priceOf(product, now), now)
  const reduced = OFFER && offerAt(now) && price < was && !product.outOfStock ? OFFER : null
  // Données pour Google (un seul format vendu → une seule offre). Pas de note ni d'avis ici.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: schemaName(product),
    description: [
      plain(product.description),
      product.calligraphyDescription,
      product.isBundle
        ? `${product.bundleSize} tableaux 30 × 40 cm, livrés dans leur cadre en bois, teinte noyer ou naturelle, prêts à accrocher.`
        : 'Tableau 30 × 40 cm livré dans son cadre en bois, teinte noyer ou naturelle, prêt à accrocher.',
    ]
      .filter(Boolean)
      .join(' '),
    image: allImages(product)
      .slice(0, 8)
      .map((src) => `${SITE_URL}${src}`),
    sku: product.id,
    brand: { '@type': 'Brand', name: SITE_NAME },
    offers: {
      '@type': 'Offer',
      name: FORMATS[DEFAULT_FORMAT],
      priceCurrency: 'EUR',
      price: (reduced ? price : was).toFixed(2),
      ...(reduced && {
        priceValidUntil: reduced.lastDay,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceType: 'https://schema.org/StrikethroughPrice',
          price: was.toFixed(2),
          priceCurrency: 'EUR',
        },
      }),
      availability: product.outOfStock ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
      url,
      ...offerTerms(),
    },
  }

  const path = crumbs({ name: 'Tableaux encadrés', path: '/boutique' }, product)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, path]) }} />
      <ProductPageClient product={product} related={relatedProducts(product)} />
    </>
  )
}
