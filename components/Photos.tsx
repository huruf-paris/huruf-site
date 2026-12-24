import Image from '@/components/Img'
import { photoFocus } from '@/data/products'

interface Props {
  /** Une photo, ou deux pour un duo */
  srcs: string[]
  /** Une description par photo. Sans elle, la photo est décorative : le nom est écrit à côté */
  alts?: string[]
  sizes: string
  className?: string
  priority?: boolean
}

/** La photo d'un article, ou les deux photos d'un duo côte à côte : jamais un montage. */
export default function Photos({ srcs, alts = [], sizes, className, priority = false }: Props) {
  const first = { priority, fetchPriority: priority ? ('high' as const) : undefined }
  if (srcs.length === 1) return <Image className={className} src={srcs[0]} alt={alts[0] ?? ''} fill sizes={sizes} {...first} />
  return (
    <span className={className ? `twin ${className}` : 'twin'}>
      {srcs.map((src, i) => (
        <span key={src}>
          <Image src={src} alt={alts[i] ?? ''} fill sizes={sizes} {...first} style={{ objectPosition: photoFocus(src) }} />
        </span>
      ))}
    </span>
  )
}
