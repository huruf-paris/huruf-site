import { products, FORMATS, type Format, type Product } from '@/data/products'
import { SITE_URL } from './seo'

/**
 * Flux produits (Google Merchant Center et Pinterest Catalogs) : RSS 2.0 + espace de noms g:.
 * Généré depuis data/products.ts : il suit toujours le catalogue (prix, stock, photos).
 */
function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** Photos du produit pour le flux : rendus du studio d'abord, sans doublon. */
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
    p.description,
    p.calligraphyDescription,
    frame,
    'Impression haute définition chez un imprimeur professionnel. Livraison offerte.',
  ]
    .filter(Boolean)
    .join(' ')
}

export function buildFeed(): string {
  const items = products
    .flatMap((p) =>
      (Object.keys(FORMATS) as Format[]).map((fmt) => {
        const price = p.prices[fmt].single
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
      <g:price>${price.toFixed(2)} EUR</g:price>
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
