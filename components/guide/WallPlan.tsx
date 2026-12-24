import { arrow, r } from '@/lib/plan'

/**
 * Trois affiches de 61 × 91 cm au-dessus d'une banquette de 3 mètres : un plan coté, à l'échelle, vu de face.
 * Des feuilles sans calligraphie, jamais nos affiches posées dans une pièce. Le texte à côté dit la même chose :
 * le dessin est caché aux lecteurs d'écran.
 */
const W = 390
/** Unités du dessin par centimètre */
const S = 1.1
const BENCH = 300
/** Hauteurs depuis le sol, en centimètres : le bois, l'assise, le haut des coussins */
const [WOOD, SEAT, BACK] = [16, 42, 80]
const [SHEET_W, SHEET_H, SPACE, GAP] = [61, 91, 5, 18]
const TOP = 40

const row = 3 * SHEET_W + 2 * SPACE
const floor = TOP + (SHEET_H + GAP + BACK) * S
const y = (cm: number) => r(floor - cm * S)
const left = (W - BENCH * S) / 2
const x0 = (W - row * S) / 2
const last = floor + 20
const mid = BACK + GAP + SHEET_H / 2

export default function WallPlan() {
  const sheets = [0, 1, 2].map((i) => x0 + i * (SHEET_W + SPACE) * S)
  const back = (BENCH / 5) * S
  return (
    <svg className="plan wall" viewBox={`0 0 ${W} ${Math.round(last + 14)}`} aria-hidden="true" focusable="false">
      <path className="sun" d={`M40 0h58l126 ${r(floor)}h-58zM110 0h58l126 ${r(floor)}h-58z`} />
      <rect className="floor" y={r(floor)} width={W} height="60" />
      {/* La banquette : une base en bois, un matelas, cinq grands coussins et leur liseré */}
      <ellipse cx={W / 2} cy={r(floor)} rx={r((BENCH * S) / 2 + 5)} ry="3" fill="#5A4630" opacity=".2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={r(left + i * back + 0.8)} y={y(BACK)} width={r(back - 1.6)} height={r((BACK - SEAT + 8) * S)} rx="6" fill="#E6D5BA" stroke="#BE9F70" strokeWidth="1.1" />
      ))}
      {[
        [left + back * 0.92, -6, '#1C3A2B'],
        [left + back * 3.42, 6, '#1C3A2B'],
        [left + back * 4.14, -5, '#fff'],
      ].map(([x, turn, fill]) => (
        <rect key={String(x)} x={r(Number(x))} y={y(73)} width="35" height="35" rx="4" fill={String(fill)} transform={`rotate(${turn} ${r(Number(x) + 17)} ${r(y(73) + 17)})`} />
      ))}
      <rect x={r(left - 3)} y={y(SEAT)} width={r(BENCH * S + 6)} height={r((SEAT - WOOD) * S)} rx="5" fill="#EBDDC6" stroke="#BE9F70" strokeWidth="1.1" />
      <rect x={r(left)} y={y(WOOD)} width={r(BENCH * S)} height={r(WOOD * S)} fill="#6B4631" />
      <path d={`M${r(left + 6)} ${y(WOOD / 2)}h${r(BENCH * S - 12)}`} stroke="#8D6446" strokeWidth="1.4" strokeDasharray="7 4" />
      {sheets.map((x) => (
        <g key={x} className="on">
          <rect className="shade" x={r(x + 1.5)} y={r(TOP + 2.5)} width={r(SHEET_W * S)} height={r(SHEET_H * S)} />
          <rect className="paper" x={r(x)} y={TOP} width={r(SHEET_W * S)} height={r(SHEET_H * S)} />
          <rect className="rim" x={r(x + 4)} y={TOP + 4} width={r(SHEET_W * S - 8)} height={r(SHEET_H * S - 8)} />
        </g>
      ))}
      <path className="cote" d={arrow(x0 + 0.5, x0 + row * S - 0.5, TOP - 13, false, 27)} />
      <text x={W / 2} y={TOP - 8.5}>
        1,93 m
      </text>
      <path className="cote" d={arrow(y(BACK + GAP) + 0.5, y(BACK) - 1.5, x0 + row * S + 11, true)} />
      <text className="start" x={r(x0 + row * S + 18)} y={r(y(BACK + GAP / 2) + 4.5)}>
        15 à 20 cm
      </text>
      <path className="cote" d={arrow(y(mid), floor - 0.5, 13, true)} />
      <path className="cote dots" d={`M13 ${y(mid)}H${r(x0 - 4)}`} />
      <text className="start" x="21" y={r(y(mid) - 6)}>
        1,40 m
      </text>
      <path className="cote" d={arrow(left, left + BENCH * S, last, false, 58)} />
      <text x={W / 2} y={r(last + 4.5)}>
        banquette de 3 m
      </text>
    </svg>
  )
}
