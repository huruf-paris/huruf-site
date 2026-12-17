import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import ProductCard from '@/components/ProductCard'
import Promises from '@/components/Promises'
import Reviews from '@/components/Reviews'
import Faq from '@/components/Faq'
import Icon from '@/components/Icon'
import HeroFilm from '@/components/home/HeroFilm'
import FrameDemo from '@/components/home/FrameDemo'
import FilmButton from '@/components/home/FilmButton'
import CopyCode from '@/components/home/CopyCode'
import { homeProducts, listedProducts, lowestPrice } from '@/data/products'
import { FILMS, HOME_FAQ, HOME_FILMS, SOCIALS, WELCOME_CODE } from '@/data/site'
import { eur } from '@/lib/format'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function HomePage() {
  const four = homeProducts()
  const total = listedProducts().length

  return (
    <div className="view">
      <section className="hero" aria-labelledby="heroT">
        <div className="hero-in">
          <HeroFilm />
          <div className="hero-text">
            <h1 id="heroT">Calligraphie arabe encadrée</h1>
            <p className="sub">Cadre inclus, dès {eur(lowestPrice())}.</p>
            <Link className="btn" href="/boutique">
              Voir les tableaux
            </Link>
          </div>
        </div>
      </section>

      <section className="sec" id="tableaux">
        <div className="wrap">
          <div className="sec-head">
            <h2>Les tableaux</h2>
          </div>
          <div className="grid" id="homeGrid">
            {four.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="more">
            <Link className="btn ghost" href="/boutique">
              Voir les {total} tableaux
            </Link>
          </div>
          <Promises />
        </div>
      </section>

      <section className="split" id="cadres" aria-labelledby="cadresT">
        <div className="split-top">
          <div className="wrap">
            <h2 className="h2" id="cadresT">
              Le cadre est inclus
            </h2>
            <p className="sub">Deux teintes au choix, au même prix.</p>
          </div>
        </div>
        <FrameDemo />
      </section>

      <section className="lots" id="remise">
        <Link className="lots-img" href="/boutique/trio-chukr-sabr-hubb" aria-label="Voir le trio Chukr, Sabr et Hubb">
          <Image src="/images/studio/f/trio-noyer-0.webp" alt="" fill sizes="(max-width: 899px) 100vw, 50vw" />
        </Link>
        <div className="lots-txt">
          <h2>À deux ou à trois</h2>
          <p>−10 % dès 2 articles, sans code.</p>
          <Link className="btn" href="/boutique/lots">
            Voir les lots
          </Link>
        </div>
      </section>

      <section className="sec" id="films">
        <div className="wrap">
          <div className="sec-head">
            <h2>Nos tableaux en mouvement</h2>
          </div>
          <div className="reels">
            {HOME_FILMS.map((k) => (
              <figure className="reel" key={k}>
                <FilmButton k={k} />
                <figcaption>
                  {FILMS[k].title}
                  {FILMS[k].slug && <Link href={`/boutique/${FILMS[k].slug}`}>Voir le tableau</Link>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sec tight" id="avis">
        <div className="wrap">
          <div className="sec-head">
            <h2>Avis clients</h2>
          </div>
          <Reviews count={5} />
          <a className="lnk ig" href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer">
            <Icon name="ig" />
            Nos tableaux sur Instagram
          </a>
        </div>
      </section>

      <section className="sec tight" id="faq">
        <div className="wrap">
          <div className="sec-head">
            <h2>Questions</h2>
          </div>
          <Faq items={HOME_FAQ} />
          <p className="all-q">
            <Link className="lnk" href="/faq">
              Toutes les questions
            </Link>
          </p>
        </div>
      </section>

      <section className="welcome" id="bienvenue">
        <div className="wrap">
          <div>
            <h2 className="h2">−10 % sur votre première commande</h2>
            <p className="sub" style={{ marginTop: 6 }}>
              Avec ce code, au moment du paiement.
            </p>
          </div>
          <div className="ticket">
            <b>{WELCOME_CODE}</b>
            <CopyCode code={WELCOME_CODE} />
          </div>
        </div>
      </section>
    </div>
  )
}
