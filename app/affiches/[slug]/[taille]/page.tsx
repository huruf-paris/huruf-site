import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AfficheFiche, { posterMeta } from '@/components/affiches/AfficheFiche'
import { getAffiche, shownAffiches } from '@/data/affiches'
import { formatsOf } from '@/data/products'

/** /affiches/nour/50x70 : la fiche, avec cette taille déjà choisie (flux de Google Shopping, lib/feed.ts) */
interface PageProps {
  params: Promise<{ slug: string; taille: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return shownAffiches().flatMap((p) => formatsOf(p).map((taille) => ({ slug: p.slug, taille })))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const p = getAffiche((await params).slug)
  return p ? posterMeta(p) : {}
}

export default async function AfficheTaillePage({ params }: PageProps) {
  const { slug, taille } = await params
  const p = getAffiche(slug)
  const size = p && formatsOf(p).find((f) => f === taille)
  if (!p || !size) notFound()
  return <AfficheFiche product={p} size={size} />
}
