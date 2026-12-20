import { FORMATS, formatsOf, type Format, type Product } from '@/data/products'
import { eur } from '@/lib/format'

interface Props {
  product: Product
  format: Format
  /** Le prix du choix en cours (une, deux, trois) dans chaque taille */
  priceIn: (f: Format) => number
  onPick: (f: Format) => void
}

/** Les cinq tailles et leur prix, toujours visibles : à la place du choix du bois sur un tableau. */
export default function SizePicker({ product: p, format, priceIn, onPick }: Props) {
  return (
    <div className="sizes" role="group" aria-label="Taille, en centimètres">
      {formatsOf(p).map((f) => (
        <button key={f} type="button" data-size={f} aria-pressed={f === format} onClick={() => onPick(f)}>
          <b>
            {FORMATS[f].replace(/\s*cm$/, '')}
            <span className="sr"> cm, </span>
          </b>
          <span>{eur(priceIn(f))}</span>
        </button>
      ))}
    </div>
  )
}
