import { PAPER } from '@/data/affiches'
import { COLORS } from '@/data/mots'
import { FORMATS, formatsOf, hrefOf, priceOf, type Product } from '@/data/products'
import { shipRange } from './dates'
import { plain } from './format'
import { SITE_NAME, SITE_URL, trail } from './seo'

/** Ce que les deux fiches, tableau et affiche, disent à Google de la même façon. */

/** Coupe proprement au dernier mot entier avant maxLength (jamais en plein milieu d'un mot). */
function truncateAtWord(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  const cut = text.slice(0, maxLength)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim().replace(/[,.;:]$/, '')}…`
}

/** Les phrases entières qui tiennent dans maxLength ; à défaut, coupe au dernier mot entier. */
export function fitSentences(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  let out = ''
  for (const s of text.match(/[^.!?]+[.!?]+\s*/g) ?? []) {
    if ((out + s).trim().length > maxLength) break
    out += s
  }
  if (out.trim()) return out.trim()
  // Pas de phrase entière : la partie avant « : », si elle tient (« Trois tableaux assortis sur fond pêche. »)
  const colon = text.indexOf(' : ')
  if (colon > 0 && colon < maxLength) return `${text.slice(0, colon).trim()}.`
  return truncateAtWord(text, maxLength)
}

/** Le fil d'Ariane d'une fiche : « Affiches sans cadre > Nour » */
export const crumbs = (list: { name: string; path: string }, p: Product) => trail(list, { name: plain(p.name), path: hrefOf(p) })

/** Les conditions de vente dans les données pour Google : état, vendeur, livraison, retour (CGV, §5 et §6) */
export const offerTerms = (poster = false) => ({
  itemCondition: 'https://schema.org/NewCondition',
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
      // L'expédition (lib/dates.ts), puis 3 à 5 jours ouvrés de transport en France (CGV)
      handlingTime: { '@type': 'QuantitativeValue', minValue: shipRange(poster)[0], maxValue: shipRange(poster)[1], unitCode: 'DAY' },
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
})

/** Le nom d'une affiche pour Google : « Affiche Nour, la lumière », « Duo d'affiches : Hubb · Rahma » */
export const posterName = (p: Product) =>
  plain(p.isBundle ? p.nameFr : `${p.nameFr}, ${p.subtitle.charAt(0).toLowerCase()}${p.subtitle.slice(1)}`)

/**
 * Une affiche pour Google : le même dessin en cinq tailles, chacune avec son prix et son adresse
 * (developers.google.com, « product variants », lu le 20/12/2026). Ni note ni avis : ceux de la boutique parlent
 * des tableaux encadrés.
 */
export const posterLd = (p: Product, now: number) => {
  const name = posterName(p)
  const description = plain(
    `${p.description} ${p.isBundle ? `${p.bundleSize} affiches livrées` : 'Affiche livrée'} sans cadre, sur papier photo mat 200 g, impression haute définition ${PAPER.where}.`
  )
  const url = `${SITE_URL}${hrefOf(p)}`
  const brand = { '@type': 'Brand', name: SITE_NAME }
  const colors = COLORS[p.slug]
  const look = { material: 'Papier photo 200 g, finition mate', ...(colors && { color: colors.join(', ') }) }
  return {
    '@context': 'https://schema.org',
    '@type': 'ProductGroup',
    name,
    description,
    url,
    brand,
    productGroupID: p.id,
    variesBy: ['https://schema.org/size'],
    image: p.images.map((src) => `${SITE_URL}${src}`),
    ...look,
    hasVariant: formatsOf(p).map((f) => ({
      '@type': 'Product',
      name: `${name}, ${FORMATS[f]}`,
      description,
      sku: `${p.id}-${f}`,
      size: FORMATS[f],
      ...look,
      brand,
      image: [`${SITE_URL}${p.cover}`, `${SITE_URL}/images/flux/${p.slug}.jpg`],
      offers: {
        '@type': 'Offer',
        url: `${url}/${f}`,
        priceCurrency: 'EUR',
        price: priceOf(p, now, f).toFixed(2),
        availability: 'https://schema.org/InStock',
        ...offerTerms(true),
      },
    })),
  }
}
