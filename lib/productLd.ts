import { shipRange } from './dates'
import { SITE_NAME } from './seo'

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
  // Pas de phrase entière : la partie avant « : », si elle tient (« Trois tableaux assortis sur fond doré. »)
  const colon = text.indexOf(' : ')
  if (colon > 0 && colon < maxLength) return `${text.slice(0, colon).trim()}.`
  return truncateAtWord(text, maxLength)
}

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
