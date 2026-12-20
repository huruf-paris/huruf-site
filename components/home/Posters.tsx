import Link from 'next/link'
import PosterCard from '../affiches/PosterCard'
import { getAffiche, lowestAffiche } from '@/data/affiches'
import { eur } from '@/lib/format'

/** Une affiche de chaque famille, et des lots : on voit tout de suite qu'il y a du choix */
const PICK = ['nour', 'lot-verger', 'hubb', 'makkah', 'trio-nour-rahma-sabr', 'ayat-al-kursi', 'chukr', 'grenade']

/** Après les tableaux encadrés, l'autre gamme, sans les mélanger : ces affiches existent seulement sans cadre */
export default function Posters() {
  return (
    <section className="sec" id="affiches">
      <div className="wrap">
        <div className="sec-head">
          <h2>Affiches sans cadre</h2>
        </div>
        <p className="sub sec-sub">Le papier seul, pour votre cadre. Cinq tailles, dès {eur(lowestAffiche())}.</p>
        <div className="hscroll">
          {PICK.flatMap((slug) => getAffiche(slug) ?? []).map((p) => (
            <PosterCard key={p.id} product={p} />
          ))}
        </div>
        <div className="more">
          <Link className="btn ghost" href="/affiches">
            Voir toutes les affiches
          </Link>
        </div>
      </div>
    </section>
  )
}
