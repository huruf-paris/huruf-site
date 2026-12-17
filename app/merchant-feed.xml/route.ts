import { buildFeed, FEED_HEADERS } from '@/lib/feed'

// Flux produit Google Merchant Center (RSS 2.0 + namespace g:)
// À coller dans Merchant Center → Produits → Flux : https://www.huruf-paris.fr/merchant-feed.xml
export const dynamic = 'force-static'

export async function GET() {
  return new Response(buildFeed(), { headers: FEED_HEADERS })
}
