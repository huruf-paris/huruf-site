'use client'

import GiftSection from '../GiftSection'
import { useNow } from '../NowProvider'
import { readyIdeas } from '@/data/ideas'

/** Le tableau d'une idée cadeau, sur sa page. Le prix et la date limite suivent l'heure réelle. */
export default function GiftOf({ id }: { id: string }) {
  const { now } = useNow()
  const idea = readyIdeas(now).find((i) => i.id === id)
  return idea ? <GiftSection idea={idea} alone priority /> : null
}
