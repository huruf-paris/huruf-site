'use client'

import { Fragment, useEffect, useState } from 'react'
import Feuille from './Feuille'
import Icon from '../Icon'
import ShareButton from '../ShareButton'
import { useNow } from '../NowProvider'
import { fajrDuJour, fichiers, joursDe, nights, NOM_METHODE, RAMADAN, type Heures, type Jour, type Methode } from '@/data/ramadan'
import { leftText, parisDay } from '@/lib/dates'

const SAVED = 'huruf-fajr'
const WEEK = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.']
const MONTHS: Record<string, string> = { '02': 'Février', '03': 'Mars' }

/** L'instant d'une heure de Paris : tout le Ramadan 2027 est en heure d'hiver */
const at = (day: string, h: string) => Date.parse(`${day}T${h}:00+01:00`)

interface Props {
  ville: Heures
  path: string
  /** Pourquoi ce choix-là est proposé au départ dans cette ville */
  depart: string
  /** L'affiche montrée juste après la feuille */
  mur: React.ReactNode
  children: React.ReactNode
}

/** Le haut de la page d'une ville : l'heure du Fajr de sa mosquée, la feuille qui va avec, puis le tableau du mois. */
export default function Horaires({ ville, path, depart, mur, children }: Props) {
  const { slug, nom, methodes, defaut } = ville
  const { now, live } = useNow()
  const [m, setM] = useState<Methode>(defaut)

  // Le choix fait une fois est gardé sur le téléphone, ville par ville
  useEffect(() => {
    try {
      const v = Number(localStorage.getItem(`${SAVED}-${slug}`)) as Methode
      if (methodes.includes(v)) setM(v)
    } catch {}
  }, [slug, methodes])
  const choose = (v: Methode) => {
    setM(v)
    try {
      localStorage.setItem(`${SAVED}-${slug}`, String(v))
    } catch {}
  }

  const files = fichiers(slug, m)
  const jours = joursDe(ville, m)
  const today = live ? parisDay(now) : ''
  const reel = live ? fajrDuJour(ville, today) : null
  const fajr = reel ?? fajrDuJour(ville, RAMADAN.first)!

  return (
    <>
      <div className="guide-top avec-mur">
        <div className="guide-txt">
          {children}
          <Next jours={jours} now={now} live={live} />
          <fieldset className={`modes n${methodes.length}`} data-live={live || undefined}>
            <legend>{reel ? 'Aujourd’hui, quelle heure de Fajr donne votre mosquée ?' : 'Le 8 février, quelle heure de Fajr donne votre mosquée ?'}</legend>
            <div>
              {methodes.map((v, i) => (
                <button key={v} type="button" aria-pressed={v === m} onClick={() => choose(v)}>
                  <b>{fajr[i]}</b>
                  <span>{NOM_METHODE[v]}</span>
                </button>
              ))}
            </div>
            <p className="small">{depart}</p>
          </fieldset>
          <a className="btn block" href={files.pdf} target="_blank" rel="noopener" data-calendrier={`${slug}-${m}`}>
            <Icon name="down" />
            Télécharger la feuille
          </a>
          <p className="small">
            PDF gratuit, une page A4, sans compte ni e-mail. Aussi{' '}
            <a href={files.telephone} target="_blank" rel="noopener" data-calendrier={`${slug}-${m}-telephone`}>
              en image pour le téléphone
            </a>
            .
          </p>
        </div>
        <div className="guide-fig">
          <Feuille slug={slug} m={m} alt={`Calendrier du Ramadan ${RAMADAN.year} à ${nom} : Imsak, Fajr et Iftar jour par jour, avec la forme de la lune chaque soir`} />
          <ShareButton path={path} text={`Les horaires du Ramadan ${RAMADAN.year} à ${nom} :`}>
            Envoyer à la famille
          </ShareButton>
        </div>
        {mur}
      </div>

      <section className="sec" aria-labelledby="heuresT">
        <div className="sec-head">
          <h2 id="heuresT">Les horaires à {nom}, jour par jour</h2>
        </div>
        <table className="hor">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr">Jour</span>
              </th>
              <th scope="col">Imsak</th>
              <th scope="col">Fajr</th>
              <th scope="col" className="up">
                Lever
              </th>
              <th scope="col">Dhuhr</th>
              <th scope="col">Asr</th>
              <th scope="col">Iftar</th>
              <th scope="col">Isha</th>
            </tr>
          </thead>
          <tbody>
            {jours.map((j, i) => {
              const [, mo, d] = j.day.split('-')
              const w = new Date(`${j.day}T12:00:00Z`).getUTCDay()
              const aid = j.day === RAMADAN.aid
              return (
                <Fragment key={j.day}>
                  {(i === 0 || d === '01') && (
                    <tr className="mo">
                      <th colSpan={8} scope="colgroup">
                        {MONTHS[mo]}
                      </th>
                    </tr>
                  )}
                  <tr className={[j.day === today && 'on', w === 0 && 'wk', aid && 'aid'].filter(Boolean).join(' ') || undefined}>
                    <th scope="row">
                      {WEEK[w]} <b>{Number(d)}</b>
                    </th>
                    <td className="im">{aid ? '' : j.imsak}</td>
                    <td>{j.fajr}</td>
                    <td className="up">{j.lever}</td>
                    <td>{j.dhuhr}</td>
                    <td>{j.asr}</td>
                    <td className="if">{aid ? 'Aïd' : j.iftar}</td>
                    <td>{j.isha}</td>
                  </tr>
                </Fragment>
              )
            })}
          </tbody>
        </table>
        <p className="small">
          Imsak : l’heure d’arrêter de manger, à la fin du souhour. Iftar : le coucher du soleil (Maghrib), avec 3 minutes de précaution. Ces heures sont
          calculées : celles de votre mosquée passent avant.
        </p>
      </section>
    </>
  )
}

/** « Iftar ce soir à 18:06, dans 2 h 14 min » pendant le mois ; « premier iftar dans 46 jours » avant ; rien après l'Aïd. */
function Next({ jours, now, live }: { jours: Jour[]; now: number; live: boolean }) {
  const fast = jours.slice(0, RAMADAN.days)
  const next = live ? fast.find((j) => at(j.day, j.iftar) > now) : fast[0]
  if (!next) return null
  const today = parisDay(now)
  const tonight = today === next.day
  const first = next.day === RAMADAN.first && !tonight
  const n = first ? nights(today, next.day) : 0
  return (
    <p className="nextif">
      <span>{first ? 'Premier iftar, lundi 8 février' : tonight ? 'Iftar ce soir' : 'Prochain iftar, demain'}</span>
      <b>{next.iftar}</b>
      {live && <span className="t">dans {first ? `${n}\u00a0jour${n > 1 ? 's' : ''}` : leftText(at(next.day, next.iftar), now)}</span>}
    </p>
  )
}
