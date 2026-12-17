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
