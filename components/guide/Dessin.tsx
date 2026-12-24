/** Un dessin déjà prêt en deux largeurs, servi tel quel : le nombre d'images que l'hébergeur transforme est compté chaque mois */
export default function Dessin({
  src,
  small = 640,
  width = 1200,
  height = 900,
  alt,
  sizes,
  eager,
  className,
}: {
  /** Sans « .webp » */
  src: string
  small?: number
  width?: number
  height?: number
  alt: string
  sizes: string
  eager?: boolean
  className?: string
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={`${src}-${small}.webp`}
      srcSet={`${src}-${small}.webp ${small}w, ${src}.webp ${width}w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
