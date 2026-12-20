import { formatsOf, products, priceOf, FORMATS, type Format, type Product } from '@/data/products'
import { OFFER, offerAt, priceNow } from './aov'
import { SITE_URL } from './seo'
import { plain } from './format'

/**
 * Flux produits (Google Merchant Center et Pinterest Catalogs) : RSS 2.0 + espace de noms g:.
 * Généré depuis data/products.ts : il suit toujours le catalogue (prix, stock, photos).
 * Les affiches sans cadre (data/affiches.ts) n'y sont pas.
 * Pendant une offre (lib/aov.ts) : `price` reste le prix habituel, `sale_price` est celui de la fiche,
 * avec ses dates (Merchant Center, aide 6324471 et 6324460). La remise dès 2 articles n'y est pas.
 */
function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** Photos du produit pour le flux, sans doublon. */
function feedImages(p: Product): string[] {
  return [p.cover, ...(p.gallery?.noyer ?? []), ...(p.gallery?.naturel ?? []), ...p.images].filter(
    (src, i, a) => a.indexOf(src) === i
  )
}

function feedDescription(p: Product, fmt: Format): string {
  const frame = p.isBundle
    ? `${p.bundleSize} tableaux ${FORMATS[fmt]}, livrés dans leur cadre en bois, teinte noyer ou naturelle, prêts à accrocher.`
    : `Tableau ${FORMATS[fmt]} livré dans son cadre en bois, teinte noyer ou naturelle, prêt à accrocher.`
  return [
    plain(p.description),
    p.calligraphyDescription,
    frame,
    'Impression haute définition chez un imprimeur professionnel. Livraison offerte.',
  ]
    .filter(Boolean)
    .join(' ')
}

/** Le décalage de Paris ce jour-là : « +0100 » l'hiver, « +0200 » l'été */
const parisOffset = (day: string) => {
  const h = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', hourCycle: 'h23' }).format(new Date(`${day}T12:00:00Z`))
  return `+0${Number(h) - 12}00`
}

function salePrice(price: number, now: number): string {
  const { now: sale } = priceNow(price, now)
  if (!OFFER || !offerAt(now) || sale >= price) return ''
  const { firstDay, lastDay } = OFFER
  return `
      <g:sale_price>${sale.toFixed(2)} EUR</g:sale_price>
      <g:sale_price_effective_date>${firstDay}T00:00${parisOffset(firstDay)}/${lastDay}T23:59${parisOffset(lastDay)}</g:sale_price_effective_date>`
}

export function buildFeed(now = Date.now()): string {
  const items = products
    .flatMap((p) =>
      formatsOf(p).map((fmt) => {
        const price = priceOf(p, now, fmt)
        const link = `${SITE_URL}/boutique/${p.slug}`
        const imgs = feedImages(p)
        const additional = imgs
          .slice(1, 11)
          .map((img) => `<g:additional_image_link>${SITE_URL}${img}</g:additional_image_link>`)
          .join('')
        const title = escapeXml(`${p.seoTitle}, ${FORMATS[fmt]}, ${p.isBundle ? 'cadres inclus' : 'cadre inclus'}`)
        const description = escapeXml(feedDescription(p, fmt))

        return `
    <item>
      <g:id>${p.id}-${fmt}</g:id>
      <g:item_group_id>${p.id}</g:item_group_id>
      <title>${title}</title>
      <description>${description}</description>
      <link>${link}</link>
      <g:image_link>${SITE_URL}${imgs[0]}</g:image_link>${additional}
      <g:availability>${p.outOfStock ? 'out_of_stock' : 'in_stock'}</g:availability>
      <g:price>${price.toFixed(2)} EUR</g:price>${salePrice(price, now)}
      <g:condition>new</g:condition>
      <g:brand>Hurûf Paris</g:brand>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>500045</g:google_product_category>
      <g:product_type>Calligraphie arabe encadrée</g:product_type>
      <g:size>${escapeXml(FORMATS[fmt])}</g:size>
    </item>`
      })
    )
    .join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Hurûf Paris : tableaux de calligraphie arabe</title>
    <link>${SITE_URL}</link>
    <description>Tableaux de calligraphie arabe au format 30 × 40 cm, livrés dans leur cadre en bois.</description>${items}
  </channel>
</rss>`
}

export const FEED_HEADERS = {
  'Content-Type': 'application/xml; charset=utf-8',
  'Cache-Control': 'public, max-age=3600, s-maxage=86400',
}
