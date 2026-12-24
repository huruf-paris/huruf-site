import { fichiers, type Methode } from '@/data/ramadan'

/**
 * L'aperçu d'une feuille. Les deux tailles sont déjà dans public/calendriers : on les sert telles quelles, sans passer par
 * la fabrique d'images de l'hébergeur, dont le nombre est compté chaque mois.
 */
export default function Feuille({ slug, m, alt }: { slug: string; m: Methode; alt: string }) {
  const f = fichiers(slug, m)
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="sheet"
      src={f.petite}
      srcSet={`${f.petite} 750w, ${f.vue} 1200w`}
      sizes="(max-width: 899px) 92vw, 500px"
      alt={alt}
      width={1200}
      height={1697}
      fetchPriority="high"
      decoding="async"
    />
  )
}
