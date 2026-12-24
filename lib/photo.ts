/**
 * L'adresse d'une photo à une largeur donnée : /images/affiches/sabr-1.webp devient /photos/affiches-sabr-1-660.webp.
 * Ces fichiers sont préparés avant chaque mise en ligne par scripts/photos.mjs, dans les largeurs de photo-tailles.json.
 * C'est next/image qui appelle cette fonction (next.config.js, images.loaderFile).
 */
export default function photo({ src, width }: { src: string; width: number }): string {
  return `/photos/${src.replace(/^\/(images\/)?/, '').replace(/\.\w+$/, '').replaceAll('/', '-')}-${width}.webp`
}
