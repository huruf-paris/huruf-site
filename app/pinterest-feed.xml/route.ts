import { buildFeed, FEED_HEADERS } from '@/lib/feed'

// Catalogue Pinterest (même format RSS 2.0 + namespace g: que Google Shopping, avec des photos en hauteur).
// URL déjà enregistrée côté Pinterest, inchangée :
// https://www.huruf-paris.fr/pinterest-feed.xml
// Refait au plus toutes les heures : les prix d'une offre arrivent et repartent d'eux-mêmes
export const dynamic = 'force-static'
export const revalidate = 3600

export async function GET() {
  return new Response(buildFeed('pinterest'), { headers: FEED_HEADERS })
}
