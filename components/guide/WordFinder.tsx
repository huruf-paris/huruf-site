'use client'

import { useMemo, useState } from 'react'
import Image from '@/components/Img'
import Link from 'next/link'
import Icon from '../Icon'
import Price from '../Price'
import { useNow } from '../NowProvider'
import { shownAffiches, startPrice } from '@/data/affiches'
import { SPELLINGS } from '@/data/mots'
import { hrefOf, listedProducts, priceOf, type Product } from '@/data/products'
import { priceNow } from '@/lib/aov'
import { eur } from '@/lib/format'

/** Sans accents, sans apostrophes, sans majuscules : chacun écrit l'arabe à sa façon */
const bare = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`ʿʾ-]/g, '')

interface Word {
  name: string
  meaning: string
  /** Les tableaux encadrés, puis les affiches : deux gammes, jamais mélangées */
  framed: Product[]
  posters: Product[]
  /** Tout ce que l'on peut taper pour le trouver */
  text: string
}

/** « Édition pêche » → « , fond pêche », pour un mot qui existe en plusieurs tableaux */
const edition = (p: Product) => (p.subtitle.startsWith('Édition ') ? `, ${p.subtitle.slice(8).replace('pêche', 'fond pêche')}` : '')

/** Tous les mots que nous avons, un par ligne, dans l'ordre de l'alphabet. Les lots n'y sont pas : leurs mots y sont déjà. */
function allWords(): Word[] {
  const words = new Map<string, Word>()
  const add = (p: Product, kind: 'framed' | 'posters') => {
    const name = p.name.split(',')[0]
    const w = words.get(name) ?? { name, meaning: '', framed: [], posters: [], text: '' }
    w[kind].push(p)
    // Le sens du mot : « La patience ». Celui d'une édition (« Édition pêche ») ne dit rien du mot
    if (!w.meaning || /^Édition/.test(w.meaning)) w.meaning = /^Édition/.test(p.subtitle) ? p.meaning : p.subtitle
    w.text = bare([w.text, p.name, p.subtitle, p.meaning, SPELLINGS[p.name] ?? ''].join(' '))
    words.set(name, w)
  }
  listedProducts().filter((p) => !p.isBundle).forEach((p) => add(p, 'framed'))
  shownAffiches().filter((p) => !p.isBundle).forEach((p) => add(p, 'posters'))
  return [...words.values()].sort((a, b) => a.name.localeCompare(b.name, 'fr'))
}

/** « Le mot que vous cherchez » : on tape un mot, un sens ou un prénom, la liste se réduit à ce qui existe. */
export default function WordFinder() {
  const { now } = useNow()
  const [typed, setTyped] = useState('')
  const words = useMemo(allWords, [])
  const q = bare(typed.trim())
  const found = q ? words.filter((w) => w.text.includes(q)) : words

  return (
    <div className="finder">
      <label className="find" htmlFor="mot">
        <Icon name="search" />
        <input
          id="mot"
          type="search"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder="Patience, Nour, paix…"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          maxLength={40}
        />
        <span className="sr">Votre mot, son sens ou un prénom</span>
      </label>
      <p className="small" role="status">
        {q ? (found.length ? `${found.length} mot${found.length > 1 ? 's' : ''} trouvé${found.length > 1 ? 's' : ''}` : 'Nous n’avons pas encore ce mot.') : `${words.length} mots et phrases, en calligraphie arabe`}
      </p>

      {found.length > 0 ? (
        <ul className="wlist">
          {found.map((w) => {
            const first = w.posters[0] ?? w.framed[0]
            return (
              <li key={w.name}>
                <Link className="wimg" href={hrefOf(first)} tabIndex={-1} aria-hidden="true">
                  <Image src={first.cover} alt="" width={84} height={84} sizes="84px" />
                </Link>
                <div>
                  <h2>{w.name}</h2>
                  <p>{w.meaning}</p>
                  <p className="wlinks">
                    {w.framed.map((p) => {
                      const { now: price, was } = priceNow(priceOf(p, now), now)
                      return (
                        <Link key={p.id} href={hrefOf(p)}>
                          Tableau encadré{w.framed.length > 1 && edition(p)} <Price now={price} was={was} />
                        </Link>
                      )
                    })}
                    {w.posters.map((p) => (
                      <Link key={p.id} href={hrefOf(p)}>
                        Affiche sans cadre{w.posters.length > 1 && p.name.includes(',') ? ',' + p.name.split(',')[1] : ''} <span className="px">dès {eur(startPrice(p))}</span>
                      </Link>
                    ))}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="note-box">
          <p>Dites-nous lequel. Nous ne faisons pas de pièce unique, mais cela nous aide à choisir les prochains mots.</p>
          <Link className="btn" href={`/contact?sujet=${encodeURIComponent(`Un mot que je cherche : ${typed.trim()}`)}`}>
            Proposer ce mot
          </Link>
        </div>
      )}
    </div>
  )
}
