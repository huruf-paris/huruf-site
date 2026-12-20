'use client'

import GiftSection from './GiftSection'
import { useNow } from './NowProvider'
import { readyIdeas } from '@/data/ideas'

/** Les idées cadeaux, la saison d'abord. Prix et dates limites suivent l'heure réelle. */
export default function GiftList() {
  const { now } = useNow()
  const ideas = readyIdeas(now)
  return (
    <>
      <nav className="tabs" aria-label="Aller à une idée">
        {ideas.map((i) => (
          <a className="tab" key={i.id} href={`#${i.id}`}>
            {i.tab}
          </a>
        ))}
      </nav>
      <div className="gifts">
        {ideas.map((i, n) => (
          <GiftSection key={i.id} idea={i} priority={n === 0} />
        ))}
      </div>
    </>
  )
}
