import { getImageProps } from 'next/image'

const ALT =
  'Deux tableaux de calligraphie arabe dans leur cadre en noyer, Sabr (la patience) et Hubb (l’amour), sur un mur blanc au soleil'

/**
 * La photo d'accueil. Deux cadrages de la même scène, un seul est chargé :
 * la large sur téléphone et sur les fenêtres moyennes (les cadres et les tasses restent entiers à toutes
 * les hauteurs d'écran), la carrée sur ordinateur, où la boîte est carrée.
 */
export default function HeroPhoto() {
  // fetchPriority : le téléphone la demande avant tout le reste (Next 15 ne le fait plus tout seul)
  const common = { alt: ALT, priority: true, fetchPriority: 'high' as const, quality: 92 }
  // Sur téléphone, la photo est plus large que l'écran : sa hauteur commande, ses côtés dépassent
  const { props: large } = getImageProps({
    ...common,
    src: '/images/accueil/large.webp',
    width: 1536,
    height: 1024,
    sizes: '(max-width: 559px) 140vw, 100vw',
  })
  const { props: carree } = getImageProps({
    ...common,
    src: '/images/accueil/carree.webp',
    width: 1254,
    height: 1254,
    sizes: '560px',
  })
  return (
    <picture className="hero-photo">
      <source media="(max-width: 899px)" srcSet={large.srcSet} sizes={large.sizes} />
      <img {...carree} alt={ALT} />
    </picture>
  )
}
