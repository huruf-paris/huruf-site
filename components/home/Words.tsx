'use client'

import Link from 'next/link'
import Image from '@/components/Img'
import AddButton from '../AddButton'
import Price, { Cut } from '../Price'
import { useNow } from '../NowProvider'
import { listedProducts, priceOf, sceneOf } from '@/data/products'
import { priceNow } from '@/lib/aov'

/**
 * « Une phrase vous parle ? » : un problème que l'on reconnaît, le mot qui y répond, son prix, un bouton.
 * La phrase (`say`) et la photo de la pièce (`sceneImg`) viennent de data/products.ts.
 * Chukr n'existe que dans le trio : sa carte y mène. Un tableau épuisé disparaît.
 */
const WORDS: { id: string; word: string }[] = [
  { id: 'sabr', word: 'Sabr, la patience' },
  { id: 'hubb', word: 'Hubb, l’amour' },
  { id: 'trio-chukr-sabr-hubb', word: 'Chukr, la gratitude, dans le trio' },
  { id: 'hulm', word: 'Hulm, le rêve' },
  { id: 'salam', word: 'Salam, la paix' },
  { id: 'allah-akbar-dore', word: 'Allahu Akbar, Dieu est le plus grand' },
  { id: 'bismillah-dore', word: 'Bismillah, au nom de Dieu' },
  { id: 'subhanallah-aquarelle', word: 'Subhanallah, gloire à Dieu' },
]

export default function Words() {
  const { now } = useNow()
  const list = listedProducts()
  return (
    <section className="sec words" id="mots" aria-labelledby="motsT">
      <div className="wrap">
        <h2 className="h2" id="motsT">
          Une phrase vous parle ?
        </h2>
        <div className="hscroll word-row">
          {WORDS.map((w) => {
            const p = list.find((x) => x.id === w.id)
            if (!p) return null
            const { now: price, was } = priceNow(priceOf(p, now), now)
            const room = sceneOf(p, 'noyer') ?? p.cover
            return (
              <article className="word" key={w.id} data-item>
                <Link href={`/boutique/${p.slug}`}>
                  <span className="word-img">
                    <Image src={room} alt="" fill sizes="(max-width: 899px) 72vw, 280px" />
                    <Cut now={price} was={was} />
                  </span>
                  <h3>{p.say}</h3>
                  <span className="word-a">{w.word}</span>
                  <Price now={price} was={was} />
                </Link>
                <AddButton products={[p]} list="Phrases" data-word={p.slug} aria-label={`Ajouter ${p.name} au panier, cadre noyer`} />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
