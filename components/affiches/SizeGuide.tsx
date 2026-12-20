import { SIZE_PLACES } from '@/data/affiches'
import { FORMATS, formatsOf, type Format, type Product } from '@/data/products'
import { eur, fr } from '@/lib/format'

/**
 * « Quelle taille choisir ? » : les tailles dessinées à la même échelle qu'un canapé de 2 mètres, avec leurs
 * cotes, puis à quoi chacune sert. C'est un plan, pas une photo : des feuilles sans calligraphie, jamais nos
 * affiches posées dans une pièce. Toucher une feuille ou une ligne choisit la taille de toute la fiche.
 */

/* Le dessin : 390 unités de large, comme un téléphone. Les feuilles prennent la place que laissent les flèches. */
const W = 390
const EDGE = 14
const TOP = 20
/** La flèche de la hauteur, à gauche de chaque feuille, et le blanc avant la suivante */
const SIDE = 17
const NEXT = 7
const SOFA = { w: 200, h: 85 }

const cm = (f: Format) => f.split('x').map(Number)
const r = (n: number) => Math.round(n * 10) / 10

/** Une cote : un trait de a à b, une pointe à chaque bout, et un blanc au milieu (`hole`) pour y écrire le nombre */
function arrow(a: number, b: number, at: number, upright: boolean, hole = 0) {
  const p = (along: number, off = 0) => (upright ? `${r(at + off)} ${r(along)}` : `${r(along)} ${r(at + off)}`)
  const mid = (a + b) / 2
  const line = hole ? `M${p(a)}L${p(mid - hole)}M${p(mid + hole)}L${p(b)}` : `M${p(a)}L${p(b)}`
  return `${line}M${p(a + 4, -3)}L${p(a)}L${p(a + 4, 3)}M${p(b - 4, -3)}L${p(b)}L${p(b - 4, 3)}`
}

/** Un lot accroché côte à côte, 5 cm entre deux affiches */
function wallWidth(f: Format, pieces: number) {
  const n = pieces * cm(f)[0] + (pieces - 1) * 5
  return n < 100 ? `${n}\u00a0cm` : `${(n / 100).toFixed(2).replace('.', ',').replace(',00', '')}\u00a0m`
}

interface Props {
  product: Product
  format: Format
  /** Affiches dans le choix en cours : à plusieurs, on dit la place qu'elles prennent au mur */
  pieces: number
  priceIn: (f: Format) => number
  onPick: (f: Format) => void
}

export default function SizeGuide({ product: p, format, pieces, priceIn, onPick }: Props) {
  const sizes = formatsOf(p)
  const many = pieces > 1
  return (
    <section className="sguide" id="tailles" tabIndex={-1} aria-labelledby="taillesT">
      <h2 id="taillesT">Quelle taille choisir&nbsp;?</h2>
      <p>Les cinq tailles à la même échelle, en centimètres.</p>
      <Plan sizes={sizes} format={format} onPick={onPick} />
      <div className="sg-rows" role="group" aria-label="À quoi sert chaque taille">
        {sizes.map((f) => (
          <button key={f} type="button" data-guide={f} aria-pressed={f === format} onClick={() => onPick(f)}>
            <b>
              {FORMATS[f].replace(/\s*cm$/, '')}
              <span className="sr"> cm, </span>
            </b>
            <span>{many ? `Côte à côte\u00a0: ${wallWidth(f, pieces)} de mur` : SIZE_PLACES[f]}</span>
            <span className="sg-px">{eur(priceIn(f))}</span>
          </button>
        ))}
      </div>
      <p>{fr('Vous avez déjà un cadre ? Prenez sa taille : 21 × 30 cm, c’est une feuille A4, et 30 × 42 cm une feuille A3.')}</p>
    </section>
  )
}

/** Le dessin. Les lignes en dessous disent la même chose aux lecteurs d'écran : il leur est caché. */
function Plan({ sizes, format, onPick }: { sizes: Format[]; format: Format; onPick: (f: Format) => void }) {
  const wide = sizes.reduce((n, f) => n + cm(f)[0], 0)
  const s = (W - 2 * EDGE - sizes.length * SIDE - (sizes.length - 1) * NEXT) / wide
  const base = TOP + Math.max(...sizes.map((f) => cm(f)[1])) * s
  const sofaY = base + 38
  const sofaX = (W - SOFA.w * s) / 2
  const floor = sofaY + (SOFA.h - 7) * s
  const last = sofaY + SOFA.h * s + 13
  let next = EDGE

  return (
    <svg className="plan" viewBox={`0 0 ${W} ${Math.round(last + 13)}`} aria-hidden="true" focusable="false">
      <path className="sun" d={`M26 0h52l126 ${r(floor)}h-52zM88 0h52l126 ${r(floor)}h-52z`} />
      <rect className="floor" y={r(floor)} width={W} height="60" />
      <g transform={`translate(${r(sofaX)} ${r(sofaY)}) scale(${s.toFixed(4)})`}>
        <Sofa />
      </g>
      <path className="cote" d={arrow(sofaX, W - sofaX, last, false, 47)} />
      <text x={W / 2} y={r(last + 4.5)}>
        canapé de 2 m
      </text>
      {sizes.map((f) => {
        const [w, h] = cm(f).map((n) => n * s)
        const x = next + SIDE
        const y = base - h
        const left = next
        next = x + w + NEXT
        return (
          <g key={f} className={f === format ? 'sheet-g on' : 'sheet-g'} onClick={() => onPick(f)}>
            <rect className="hit" x={r(left)} y={r(y - 8)} width={r(SIDE + w + NEXT)} height={r(h + 36)} />
            <rect className="shade" x={r(x + 1.5)} y={r(y + 2.5)} width={r(w)} height={r(h)} />
            <rect className="paper" x={r(x)} y={r(y)} width={r(w)} height={r(h)} />
            <rect className="rim" x={r(x + 3.5)} y={r(y + 3.5)} width={r(w - 7)} height={r(h - 7)} />
            <path className="cote" d={arrow(y + 0.5, base - 0.5, left + 7.5, true, 8) + arrow(x + 0.5, x + w - 0.5, base + 8, false)} />
            <text x={r(left + 7.5)} y={r(base - h / 2 + 4.5)}>
              {cm(f)[1]}
            </text>
            <text x={r(x + w / 2)} y={r(base + 23)}>
              {cm(f)[0]}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/** Un canapé de 200 × 85 cm, vu de face, en centimètres */
function Sofa() {
  return (
    <>
      <ellipse cx="100" cy="85" rx="104" ry="3" fill="#5A4630" opacity=".18" />
      <path d="M13 72h6l-1.4 13h-3.2zM181 72h6l-1.4 13h-3.2z" fill="#6B4631" />
      <rect x="20" y="30" width="160" height="36" fill="#CDB48D" />
      <rect x="92" y="5" width="16" height="50" fill="#CDB48D" />
      <rect x="14" width="85.6" height="56" rx="8" fill="#E6D5BA" />
      <rect x="100.4" width="85.6" height="56" rx="8" fill="#E6D5BA" />
      <rect x="32" y="8" width="34" height="34" rx="5" fill="#1C3A2B" transform="rotate(-7 49 25)" />
      <rect x="136" y="10" width="31" height="31" rx="5" fill="#fff" transform="rotate(8 151 25)" />
      <rect x="18" y="40" width="81.6" height="18" rx="5" fill="#EBDDC6" />
      <rect x="100.4" y="40" width="81.6" height="18" rx="5" fill="#EBDDC6" />
      <rect x="10" y="57" width="180" height="16" rx="3" fill="#D6C09D" />
      <rect y="22" width="21" height="51" rx="8" fill="#DDC9A9" />
      <rect x="179" y="22" width="21" height="51" rx="8" fill="#DDC9A9" />
    </>
  )
}
