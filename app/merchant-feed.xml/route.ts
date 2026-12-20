import { buildFeed, FEED_HEADERS } from '@/lib/feed'

// Flux produit Google Merchant Center (RSS 2.0 + namespace g:)
// À coller dans Merchant Center → Produits → Flux : https://www.huruf-paris.fr/merchant-feed.xml
// Refait au plus toutes les heures : les prix d'une offre arrivent et repartent d'eux-mêmes
export const dynamic = 'force-static'
export const revalidate = 3600

export async function GET() {
  return new Response(buildFeed('google'), { headers: FEED_HEADERS })
}
