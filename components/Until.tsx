'use client'

import { useNow } from './NowProvider'
import { parisDay } from '@/lib/dates'

/** Une phrase qui n'a de sens que jusqu'à un jour donné, ce jour compris. Ensuite, elle s'efface toute seule. */
export default function Until({ day, children }: { day: string; children: React.ReactNode }) {
  const { now } = useNow()
  return parisDay(now) <= day ? <>{children}</> : null
}
