import { WOODS, WOOD_KEYS } from '@/data/site'
import type { Wood } from '@/data/products'

/** Les deux teintes de cadre, avec leur nom écrit. */
export default function WoodPicker({ wood, onPick }: { wood: Wood; onPick: (w: Wood) => void }) {
  return (
    <div className="woodsel" role="group" aria-label="Teinte du cadre">
      {WOOD_KEYS.map((k) => (
        <button key={k} type="button" data-wood={k} aria-pressed={k === wood} onClick={() => onPick(k)}>
          <span className="disc" style={{ backgroundImage: `url(${WOODS[k].swatch})` }} />
          <span>{WOODS[k].label}</span>
        </button>
      ))}
    </div>
  )
}
