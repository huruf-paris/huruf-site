import photo from '@/lib/photo'
import TAILLES from '@/lib/photo-tailles.json'

const ALT =
  'Deux tableaux de calligraphie arabe dans leur cadre en noyer, Sabr (la patience) et Hubb (l’amour), sur un mur blanc au soleil'

const LARGE = '/images/accueil/large.webp'
const CARREE = '/images/accueil/carree.webp'
const adresses = (src: string, largeurs: number[]) => largeurs.map((width) => `${photo({ src, width })} ${width}w`).join(', ')

/**
 * La photo d'accueil. Deux cadrages de la même scène, un seul est chargé :
 * la large sur téléphone et sur les fenêtres moyennes (les cadres et les tasses restent entiers à toutes
 * les hauteurs d'écran), la carrée sur ordinateur, où la boîte est carrée.
 */
export default function HeroPhoto() {
  return (
    <picture className="hero-photo">
      {/* Sur téléphone, la photo est plus large que l'écran : sa hauteur commande, ses côtés dépassent */}
      <source media="(max-width: 899px)" srcSet={adresses(LARGE, [...TAILLES.grandes, TAILLES.accueil])} sizes="(max-width: 559px) 140vw, 100vw" />
      {/* fetchPriority : le téléphone la demande avant tout le reste */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={ALT}
        width={1254}
        height={1254}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        style={{ color: 'transparent' }}
        sizes="560px"
        srcSet={adresses(CARREE, TAILLES.grandes)}
        src={CARREE}
      />
    </picture>
  )
}
