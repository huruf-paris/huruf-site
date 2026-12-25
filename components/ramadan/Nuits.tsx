'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useNow } from '../NowProvider'
import { instant, nuitsDe, type Nuit, type VilleNuits } from '@/data/destin'
import { deVille, nights, villePath } from '@/data/ramadan'
import { parisDay } from '@/lib/dates'

const WEEK = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.']
const MONTHS: Record<string, string> = { '02': 'févr.', '03': 'mars' }

const jour = (day: string, mois: boolean) => {
  const [, m, d] = day.split('-')
  const n = Number(d)
  return `${WEEK[new Date(`${day}T12:00:00Z`).getUTCDay()]}\u00a0${n === 1 ? '1er' : n}${mois ? `\u00a0${MONTHS[m]}` : ''}`
}

/** « du ven. 5 au sam. 6 mars » : le mois est écrit deux fois seulement quand il change */
const dates = ({ soir, matin }: Nuit) => `du ${jour(soir, soir.slice(5, 7) !== matin.slice(5, 7))} au ${jour(matin, true)}`

/** La nuit en cours, ou celle qui commence ce soir */
const cetteNuit = (nuits: Nuit[], now: number) => {
  const x = nuits.find((n) => instant(n.matin, n.fin) > now)
  return x && instant(x.soir, '00:00') <= now ? x : undefined
}

/** « Elles commencent dans 64 jours », puis « Ce soir, la 25e nuit », puis rien. */
export function CeSoir({ ville }: { ville: VilleNuits }) {
  const { now, live } = useNow()
  const nuits = nuitsDe(ville)
  const last = nuits[nuits.length - 1]
  if (!live || instant(last.matin, last.fin) <= now) return <p className="nextif empty" aria-hidden="true" />
  const x = cetteNuit(nuits, now)
  if (x)
    return (
      <p className="nextif">
        <span>{parisDay(now) === x.soir ? 'Ce soir, la' : 'Cette nuit, la'}</span>
        <b>{x.n}e nuit</b>
      </p>
    )
  const n = nights(parisDay(now), nuits[0].soir)
  return (
    <p className="nextif">
      <span>Elles commencent le 27{'\u00a0'}février, dans</span>
      <b className="t">
        {n}
        {'\u00a0'}jour{n > 1 && 's'}
      </b>
    </p>
  )
}

/** Les dernières nuits, avec leurs heures dans la ville choisie. L'adresse #lyon ouvre la page sur Lyon. */
export default function Nuits({ villes, depart }: { villes: VilleNuits[]; depart: string }) {
  const { now, live } = useNow()
  const [slug, setSlug] = useState(depart)
  useEffect(() => {
    const read = () => {
      const s = window.location.hash.slice(1)
      if (villes.some((v) => v.slug === s)) setSlug(s)
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [villes])
  const ville = villes.find((v) => v.slug === slug)!
  const nuits = nuitsDe(ville)
  const on = live ? cetteNuit(nuits, now)?.n : undefined

  return (
    <>
      {villes.map((v) => (
        <span key={v.slug} id={v.slug} className="ancre" />
      ))}
      <p className="choix-ville">
        <label htmlFor="ville">Votre ville</label>
        <select id="ville" value={slug} onChange={(e) => setSlug(e.target.value)}>
          {villes.map((v) => (
            <option key={v.slug} value={v.slug}>
              {v.nom}
            </option>
          ))}
        </select>
      </p>
      <table className="hor nuits">
        <thead>
          <tr>
            <th scope="col">
              <span className="sr">Nuit</span>
            </th>
            <th scope="col">Début</th>
            <th scope="col">Dernier tiers</th>
            <th scope="col">Fajr</th>
          </tr>
        </thead>
        <tbody>
          {nuits.map((x) => (
            <tr key={x.n} className={[x.n % 2 && 'imp', x.n === on && 'on'].filter(Boolean).join(' ') || undefined}>
              <th scope="row">
                <b>{x.n}e</b> <span>{dates(x)}</span>
              </th>
              <td>{x.debut}</td>
              <td>{x.tiers}</td>
              <td>{x.fin}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="page-links">
        <Link className="lnk" href={villePath(ville)}>
          Tous les horaires {deVille(ville.nom)}, et sa feuille
        </Link>
      </p>
      <p className="small">
        Le début est l’heure de l’iftar. Le dernier tiers est calculé entre l’iftar et le Fajr. Les heures de votre mosquée passent avant{'\u00a0'}: si
        son Fajr est différent, le dernier tiers bouge un peu aussi.
      </p>
    </>
  )
}
