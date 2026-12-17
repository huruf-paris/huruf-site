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
import { pageMeta, SITE_URL, SITE_NAME } from '@/lib/seo'
import ProductPageClient from './ProductPageClient'

interface PageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

/** Coupe proprement au dernier mot entier avant maxLength (jamais en plein milieu d'un mot). */
function truncateAtWord(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  const cut = text.slice(0, maxLength)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim().replace(/[,.;:]$/, '')}…`
}

const price2 = (p: Product) => priceOf(p).toFixed(2).replace('.', ',')

/** Toutes les photos du produit (rendus du studio d'abord), sans doublon. */
function allImages(p: Product): string[] {
  return [p.cover, ...(p.gallery?.noyer ?? []), ...(p.gallery?.naturel ?? []), ...p.images].filter(
    (src, i, a) => a.indexOf(src) === i
  )
}

/** Nom du produit pour Google : « Sabr, la patience », « Trio Chukr · Sabr · Hubb » */
const schemaName = (p: Product) =>
  p.isBundle ? p.name : `${p.name}, ${p.subtitle.charAt(0).toLowerCase()}${p.subtitle.slice(1)}`

export function generateMetadata({ params }: PageProps): Metadata {
  const p = getProductBySlug(params.slug)
  if (!p) return {}
  const ending = p.outOfStock
    ? ` ${FORMATS[DEFAULT_FORMAT]}, épuisé pour le moment.`
    : ` ${price2(p)} €, ${FORMATS[DEFAULT_FORMAT]}, cadre inclus, livraison offerte.`
  const description = `${truncateAtWord(p.description, 158 - ending.length)}${ending}`
  return pageMeta({
    title: p.seoTitle,
    description,
    path: `/boutique/${p.slug}`,
    image: { url: p.cover, width: 720, height: 900, alt: `${schemaName(p)}, tableau de calligraphie arabe encadré` },
  })
}

export default function ProductPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const url = `${SITE_URL}/boutique/${product.slug}`
  // Données pour Google (un seul format vendu → une seule offre). Pas de note ni d'avis ici.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: schemaName(product),
    description: [
      product.description,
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
      price: priceOf(product).toFixed(2),
      itemCondition: 'https://schema.org/NewCondition',
      availability: product.outOfStock ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
      url,
      seller: { '@type': 'Organization', name: SITE_NAME },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'EUR' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'FR' },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          businessDays: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'https://schema.org/Monday',
              'https://schema.org/Tuesday',
              'https://schema.org/Wednesday',
              'https://schema.org/Thursday',
              'https://schema.org/Friday',
            ],
          },
          // Expédition sous 3 à 5 jours ouvrés, puis 3 à 5 jours ouvrés de transport (CGV)
          handlingTime: { '@type': 'QuantitativeValue', minValue: 3, maxValue: 5, unitCode: 'DAY' },
          transitTime: { '@type': 'QuantitativeValue', minValue: 3, maxValue: 5, unitCode: 'DAY' },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'FR',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
      },
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductPageClient product={product} related={relatedProducts(product)} />
    </>
  )
}
