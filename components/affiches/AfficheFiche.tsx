import type { Metadata } from 'next'
import AffichePageClient from '@/app/affiches/[slug]/AffichePageClient'
import { postersOf, selection, startPrice } from '@/data/affiches'
import { hrefOf, type Format, type Product } from '@/data/products'
import { eur, plain } from '@/lib/format'
import { crumbs, fitSentences, posterLd, posterName } from '@/lib/productLd'
import { pageMeta } from '@/lib/seo'

/**
 * La fiche d'une affiche, pour ses deux adresses : /affiches/nour, celle du site, et /affiches/nour/50x70, où la
 * taille est déjà choisie. Google Shopping envoie sur la deuxième : le prix est juste dès la première seconde.
 * Les deux disent à Google que la page de référence est la première.
 */
export function posterMeta(p: Product): Metadata {
  const ending = plain(` Sans cadre, cinq tailles, dès ${eur(startPrice(p))}. Livraison offerte en Europe.`)
  return pageMeta({
    title: p.seoTitle,
    description: `${fitSentences(plain(p.description), 158 - ending.length)}${ending}`,
    path: hrefOf(p),
    image: { url: p.cover, width: 1254, height: 1254, alt: `${posterName(p)}, calligraphie arabe au mur` },
  })
}

/**
 * « Complétez votre mur » : les autres affiches, ou les autres lots, la même famille d'abord. On part de celles
 * qui suivent dans la page des affiches : chaque fiche en montre d'autres, et aucune n'est oubliée.
 */
function around(p: Product): Product[] {
  const same = (x: Product) => x.poster?.family === p.poster?.family
  const all = selection()
  const at = all.findIndex((x) => x.id === p.id)
  const list = [...all.slice(at + 1), ...all.slice(0, at)].filter((x) => Boolean(x.isBundle) === Boolean(p.isBundle))
  return [...list.filter(same), ...list.filter((x) => !same(x))].slice(0, 8)
}

export default function AfficheFiche({ product: p, size }: { product: Product; size?: Format }) {
  const data = [posterLd(p, Date.now()), crumbs({ name: 'Affiches sans cadre', path: '/affiches' }, p)]
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <AffichePageClient product={p} parts={postersOf(p)} related={around(p)} size={size} />
    </>
  )
}
