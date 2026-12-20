import { getImageProps } from 'next/image'

/** Tailles des grandes photos de la fiche (galerie). À garder identiques partout où on les précharge. */
export const SLIDE_SIZES = '(max-width: 899px) 420px, (max-width: 1180px) 52vw, 600px'
/** Même qualité que la photo agrandie : sur téléphone c'est le même fichier, le zoom s'ouvre sans rien télécharger. */
export const SLIDE_QUALITY = 85

/**
 * Charge et décode une image exactement comme next/image la demandera (mêmes tailles, même qualité),
 * pour qu'elle soit prête quand la nouvelle vue s'affiche. N'attend jamais plus de maxMs.
 */
export function preloadImage(src: string, sizes: string, maxMs: number, quality?: number): Promise<void> {
  try {
    const { props } = getImageProps({ src, alt: '', fill: true, sizes, quality })
    const im = new window.Image()
    if (props.sizes) im.sizes = props.sizes
    if (props.srcSet) im.srcset = props.srcSet
    im.src = props.src
    return Promise.race([
      im.decode().catch(() => undefined),
      new Promise<void>((r) => setTimeout(r, maxMs)),
    ]).then(() => undefined)
  } catch {
    return Promise.resolve()
  }
}
