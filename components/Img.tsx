import Image, { type ImageProps } from 'next/image'

/**
 * Toutes les photos du site passent par ici. Le navigateur prend la bonne taille dans « srcset » ; l'adresse
 * principale reste celle du fichier d'origine, comme dans le plan du site et les données produit : pour
 * Google Images, une photo n'a qu'une adresse.
 */
export default function Img({ src, ...rest }: Omit<ImageProps, 'src'> & { src: string }) {
  return <Image src={src} overrideSrc={src} {...rest} />
}
