import { PAPER, shownAffiches } from '@/data/affiches'
import { COLORS, FEED_TITLES, SPELLINGS } from '@/data/mots'
import { FORMATS, defaultFormat, formatsOf, hrefOf, priceOf, products, type Format, type Product } from '@/data/products'
import { OFFER, offerAt, priceNow } from './aov'
import { shipRange } from './dates'
import { plain } from './format'
import { SITE_NAME, SITE_URL } from './seo'

/**
 * Flux produits (RSS 2.0 + espace de noms g:) : Google Merchant Center et catalogue Pinterest. Générés depuis le
 * catalogue, ils suivent toujours les prix, le stock et les photos.
 *
 * Google (aides de Merchant Center lues le 20/12/2026) :
 * - une taille d'affiche = un article, avec l'adresse où cette taille est déjà choisie (6324507, 4752265) ;
 * - l'image principale montre seulement ce qui est vendu (6324350) : l'affiche à plat, sans cadre (images/flux) ;
 * - ni prix, ni livraison, ni nom de boutique dans un titre ou une description (6324415, 6324468) : la livraison a
 *   son propre champ (6324484), une offre datée aussi (6324471, 6324460). La remise dès 2 articles n'y est pas.
 * Titres et descriptions : la fiche technique du produit, assemblée à partir du catalogue.
 *
 * Pinterest : une affiche = une épingle, dans la taille que la fiche montre d'abord, avec une photo en hauteur
 * (images/epingles).
 */
type Shop = 'google' | 'pinterest'

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

const tag = (name: string, value: string | number) => `\n      <${name}>${escapeXml(plain(String(value)))}</${name}>`

/** « Maison et jardin > Décorations > Œuvres d'art > Affiches, reproductions et œuvres graphiques » */
const CATEGORY = 500044

/** Les pays où l'on parle français, livraison offerte : [pays, transport en jours ouvrés] (CGV, §5) */
const SHIPPING: [string, [number, number]][] = [
  ['FR', [3, 5]],
  ['BE', [3, 8]],
  ['LU', [3, 8]],
  ['CH', [3, 8]],
]
const shippingTags = (poster: boolean) => {
  const [min, max] = shipRange(poster)
  return SHIPPING.map(
    ([country, [from, to]]) => `
      <g:shipping>
        <g:country>${country}</g:country>
        <g:price>0.00 EUR</g:price>
        <g:min_handling_time>${min}</g:min_handling_time>
        <g:max_handling_time>${max}</g:max_handling_time>
        <g:min_transit_time>${from}</g:min_transit_time>
        <g:max_transit_time>${to}</g:max_transit_time>
      </g:shipping>`
  ).join('')
}

/** Le décalage de Paris ce jour-là : « +0100 » l'hiver, « +0200 » l'été */
const parisOffset = (day: string) => {
  const h = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', hourCycle: 'h23' }).format(new Date(`${day}T12:00:00Z`))
  return `+0${Number(h) - 12}00`
}

/** Pendant une offre (lib/aov.ts) : `price` reste le prix habituel, `sale_price` est celui de la fiche, avec ses dates */
function priceTags(p: Product, fmt: Format, now: number): string {
  const price = priceOf(p, now, fmt)
  const usual = tag('g:price', `${price.toFixed(2)} EUR`)
  if (p.poster || !OFFER || !offerAt(now)) return usual
  const { now: sale } = priceNow(price, now)
  if (sale >= price) return usual
  const { firstDay, lastDay } = OFFER
  return (
    usual +
    tag('g:sale_price', `${sale.toFixed(2)} EUR`) +
    tag('g:sale_price_effective_date', `${firstDay}T00:00${parisOffset(firstDay)}/${lastDay}T23:59${parisOffset(lastDay)}`)
  )
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)
const called = (p: Product) => FEED_TITLES[p.slug] ?? p.seoTitle
const spelled = (p: Product) => (SPELLINGS[p.name] ? `Aussi écrit\u00a0: ${SPELLINGS[p.name]}.` : '')

/** Les faits, dans l'ordre où on se les demande : le mot, la taille, le cadre, le papier, la pièce */
function facts(p: Product, fmt: Format): { title: string; text: string[]; points: string[] } {
  const n = p.bundleSize ?? 1
  const word = p.isBundle ? `${p.name}. ${p.subtitle}.` : `«\u00a0${p.name}\u00a0», ${lower(p.subtitle)}.`
  const room = p.place ? `Sa place\u00a0: ${lower(p.place)}.` : ''
  const gift = p.gift ? `À offrir\u00a0: ${lower(p.gift)}.` : ''
  if (p.poster) {
    const colors = COLORS[p.slug]?.join(', ')
    return {
      title: `${called(p)}, ${FORMATS[fmt]}, sans cadre`,
      text: [
        `${n > 1 ? `${n} affiches` : 'Affiche'} de calligraphie arabe\u00a0: ${word}`,
        `${p.poster.look}.`,
        `Taille\u00a0: ${FORMATS[fmt]}${n > 1 ? ' chacune' : ''}.`,
        `${n > 1 ? 'Vendues' : 'Vendue'} sans cadre\u00a0: un cadre du commerce de la même taille convient.`,
        `${PAPER.sheet}, finition mate, sans reflets. Impression haute définition, ${PAPER.where}.`,
        colors ? `Couleurs\u00a0: ${lower(colors)}.` : '',
        room,
        gift,
        spelled(p),
      ],
      points: [
        `${n > 1 ? 'Affiches vendues' : 'Affiche vendue'} sans cadre, à mettre dans un cadre du commerce`,
        `${PAPER.sheet}, finition mate, sans reflets`,
        `Impression haute définition, ${PAPER.where}`,
        'Cinq tailles, de 21 × 30 à 61 × 91 cm',
      ],
    }
  }
  return {
    title: `${called(p)}, ${FORMATS[fmt]}, avec ${n > 1 ? 'cadres' : 'cadre'}`,
    text: [
      `${n > 1 ? `${n} tableaux` : 'Tableau'} de calligraphie arabe\u00a0: ${word}`,
      `Format ${FORMATS[fmt]}${n > 1 ? ' chacun, livrés dans leurs cadres' : ', livré dans son cadre'} en bois, teinte noyer ou naturelle, ${n > 1 ? 'prêts' : 'prêt'} à accrocher.`,
      p.calligraphyDescription,
      'Impression haute définition chez un imprimeur professionnel.',
      room,
      gift,
      spelled(p),
    ],
    points: [
      n > 1 ? 'Cadres en bois inclus, teinte noyer ou naturelle' : 'Cadre en bois inclus, teinte noyer ou naturelle',
      n > 1 ? 'Prêts à accrocher, attaches fournies' : 'Prêt à accrocher, attache fournie',
      `Format ${FORMATS[fmt]}${n > 1 ? ' chacun' : ''}`,
      'Impression haute définition',
    ],
  }
}

/** Les photos d'un tableau, sans doublon */
const paintingImages = (p: Product) =>
  [p.cover, ...(p.gallery?.noyer ?? []), ...(p.gallery?.naturel ?? []), ...p.images].filter((src, i, a) => a.indexOf(src) === i)

function item(p: Product, fmt: Format, shop: Shop, now: number): string {
  const google = shop === 'google'
  const poster = Boolean(p.poster)
  const sizes = google && formatsOf(p).length > 1
  const { title, text, points } = facts(p, fmt)
  const images = !poster ? paintingImages(p) : [`/images/${google ? 'flux' : 'epingles'}/${p.slug}.jpg`]
  const colors = COLORS[p.slug]
  return `
    <item>${[
      tag('g:id', `${p.id}-${fmt}`),
      // Les tailles d'une même affiche, réunies chez Google
      sizes && tag('g:item_group_id', p.id) + tag('g:item_group_title', `${called(p)}, sans cadre`),
      sizes && `\n      <g:variant_option>${tag('g:name', 'Taille')}${tag('g:value', FORMATS[fmt])}\n      </g:variant_option>`,
      tag('title', title),
      tag('description', text.filter(Boolean).join(' ')),
      tag('link', `${SITE_URL}${hrefOf(p)}${sizes ? `/${fmt}` : ''}`),
      tag('g:image_link', `${SITE_URL}${images[0]}`),
      ...images.slice(1, 11).map((src) => tag('g:additional_image_link', `${SITE_URL}${src}`)),
      tag('g:availability', p.outOfStock ? 'out_of_stock' : 'in_stock'),
      priceTags(p, fmt, now),
      tag('g:condition', 'new'),
      tag('g:brand', SITE_NAME),
      tag('g:identifier_exists', 'no'),
      tag('g:google_product_category', CATEGORY),
      tag('g:product_type', poster ? 'Affiches > Affiches islam en calligraphie arabe, sans cadre' : 'Tableaux > Tableaux islam en calligraphie arabe, avec cadre'),
      tag('g:size', FORMATS[fmt]),
      tag('g:material', poster ? 'Papier' : 'Papier/Bois'),
      colors && tag('g:color', colors.map((c) => c.charAt(0).toUpperCase() + c.slice(1)).join('/')),
      google && points.map((x) => tag('g:product_highlight', x)).join(''),
      google && shippingTags(poster),
    ]
      .filter(Boolean)
      .join('')}
    </item>`
}

export function buildFeed(shop: Shop, now = Date.now()): string {
  const items = [...products, ...shownAffiches()].flatMap((p) =>
    (p.poster && shop === 'pinterest' ? [defaultFormat(p)] : formatsOf(p)).map((fmt) => item(p, fmt, shop, now))
  )
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Hurûf Paris : tableaux et affiches de calligraphie arabe</title>
    <link>${SITE_URL}</link>
    <description>Tableaux de calligraphie arabe dans leur cadre en bois, et affiches sans cadre en cinq tailles.</description>${items.join('')}
  </channel>
</rss>`
}

export const FEED_HEADERS = {
  'Content-Type': 'application/xml; charset=utf-8',
  'Cache-Control': 'public, max-age=3600, s-maxage=86400',
}
