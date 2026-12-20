import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AfficheFiche, { posterMeta } from '@/components/affiches/AfficheFiche'
import { getAffiche, shownAffiches } from '@/data/affiches'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return shownAffiches().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const p = getAffiche((await params).slug)
  return p ? posterMeta(p) : {}
}

export default async function AffichePage({ params }: PageProps) {
  const p = getAffiche((await params).slug)
  if (!p) notFound()
  return <AfficheFiche product={p} />
}
