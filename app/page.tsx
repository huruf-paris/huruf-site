import type { Metadata } from 'next'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import Promises from '@/components/Promises'
import Reviews from '@/components/Reviews'
import Faq from '@/components/Faq'
import Icon from '@/components/Icon'
import HeroPhoto from '@/components/home/HeroPhoto'
import FrameDemo from '@/components/home/FrameDemo'
import FilmButton from '@/components/home/FilmButton'
import Ideas from '@/components/home/Ideas'
import Words from '@/components/home/Words'
import EmptyWall from '@/components/home/EmptyWall'
import FromPrice from '@/components/home/FromPrice'
import LastCall from '@/components/home/LastCall'
import OrderBy from '@/components/home/OrderBy'
import FreeCalendar from '@/components/home/FreeCalendar'
import Posters from '@/components/home/Posters'
import Compare from '@/components/Compare'
import { homeFamilies, listedProducts } from '@/data/products'
import { FILMS, HOME_FAQ, HOME_FILMS, SOCIALS } from '@/data/site'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function HomePage() {
  const families = homeFamilies()
  const total = listedProducts().length

  return (
    <div className="view">
      <section className="hero" aria-labelledby="heroT">
        <div className="hero-in">
          <HeroPhoto />
          <div className="hero-text">
            <h1 id="heroT">
              Quel mot vous manque ?{' '}
              <small>
                Calligraphie arabe encadrée, dès <FromPrice />
              </small>
            </h1>
            <Link className="btn" href="/boutique">
              Voir les tableaux
            </Link>
            <OrderBy />
          </div>
        </div>
      </section>

      <Words />

      <EmptyWall />

      <Ideas />

      <section className="sec" id="avis">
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

      <section className="sec" id="tableaux">
        <div className="wrap">
          <div className="sec-head">
            <h2>Les tableaux</h2>
          </div>
          {families.map((f) => (
            <div className="fam" id={`fam-${f.id}`} key={f.id}>
              <div className="fam-head">
                <h3>{f.title}</h3>
                <p>{f.sub}</p>
              </div>
              <div className="hscroll">
                {f.products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          ))}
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

      <section className="sec" id="compris">
        <div className="wrap">
          <h2 className="h2">Il ne manque qu’un clou</h2>
          <Compare />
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

      <FreeCalendar />

      {/* L'autre gamme, après tout ce qui parle des tableaux encadrés */}
      <Posters />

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

      <LastCall />
    </div>
  )
}
