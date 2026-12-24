/* Les dessins cotés, à l'échelle : « Quelle taille choisir ? » (SizeGuide) et la banquette du salon (WallPlan) */

export const r = (n: number) => Math.round(n * 10) / 10

/** Une cote : un trait de a à b, une pointe à chaque bout, et un blanc au milieu (`hole`) pour y écrire le nombre */
export function arrow(a: number, b: number, at: number, upright: boolean, hole = 0) {
  const p = (along: number, off = 0) => (upright ? `${r(at + off)} ${r(along)}` : `${r(along)} ${r(at + off)}`)
  const mid = (a + b) / 2
  const line = hole ? `M${p(a)}L${p(mid - hole)}M${p(mid + hole)}L${p(b)}` : `M${p(a)}L${p(b)}`
  return `${line}M${p(a + 4, -3)}L${p(a)}L${p(a + 4, 3)}M${p(b - 4, -3)}L${p(b)}L${p(b - 4, 3)}`
}
