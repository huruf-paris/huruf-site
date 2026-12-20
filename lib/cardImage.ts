/**
 * Photo affichée en ce moment sur une carte produit : la 2e photo si elle est
 * visible (survol à la souris), sinon la première. Sert à l'image qui vole
 * jusqu'au panier et au passage « la carte devient la fiche ».
 */
export function shownCardImage(scope: Element | null): HTMLImageElement | null {
  if (!scope) return null
  const second = scope.querySelector<HTMLImageElement>('img.alt.ready')
  if (second && parseFloat(getComputedStyle(second).opacity) > 0.5) return second
  return scope.querySelector<HTMLImageElement>('img:not(.alt)')
}

/** Photo de la galerie affichée en ce moment sur la fiche (components/fiche/Gallery.tsx) */
export function shownSlide(): HTMLImageElement | null {
  const sl = document.getElementById('slides')
  if (!sl || !sl.children.length) return null
  const kids = Array.from(sl.children) as HTMLElement[]
  const x0 = kids[0].offsetLeft
  let best = kids[0]
  for (const f of kids) {
    if (Math.abs(f.offsetLeft - x0 - sl.scrollLeft) < Math.abs(best.offsetLeft - x0 - sl.scrollLeft)) best = f
  }
  return best.querySelector('img')
}
