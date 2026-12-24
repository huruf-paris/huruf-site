import { getImageProps } from 'next/image'

/** Tailles des grandes photos de la fiche (galerie). À garder identiques partout où on les précharge. */
export const SLIDE_SIZES = '(max-width: 899px) 420px, (max-width: 1180px) 52vw, 600px'

/**
 * Charge et décode une image exactement comme next/image la demandera (mêmes tailles),
 * pour qu'elle soit prête quand la nouvelle vue s'affiche. N'attend jamais plus de maxMs.
 */
export function preloadImage(src: string, sizes: string, maxMs: number): Promise<void> {
  try {
    const { props } = getImageProps({ src, alt: '', fill: true, sizes })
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
