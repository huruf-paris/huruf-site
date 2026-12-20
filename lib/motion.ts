/**
 * Mouvement : toutes les durées utilisées par le code sont ici.
 * Les courbes et les durées des transitions CSS sont en haut de
 * styles/globals.css (variables --e-* et --d-*). Garder les deux en phase.
 *
 * Repères (skill boutique-qui-vend) : 100 ms pour un appui, 200 à 300 ms
 * pour un changement d'état, 400 ms au plus pour un déplacement.
 */
export const MOTION = {
  /** Fondu de la galerie quand on change de bois */
  gallerySwap: 220,
  /** Image qui vole jusqu'au panier */
  fly: 420,
  flyEasing: 'cubic-bezier(.3,0,.2,1)',
  /** Fiche : le panier s'ouvre juste après le vol de l'image */
  openCart: 480,
  /** Bouton « Ajouté » avant de revenir à « Ajouter au panier » */
  addedReset: 1400,
  /** Durée d'affichage du message « ajouté » */
  toast: 2200,
  /** Démonstration du cadre sur l'accueil (une seule fois) */
  demoToNaturel: 700,
  demoBackToNoyer: 2300,
  /** Double appui pour zoomer */
  doubleTap: 320,
  /** Attente maximale d'une image avant un fondu (bois, carte qui devient la fiche) */
  imageWait: 350,
  /** Passage entre deux pages : au-delà, la page change sans attendre (Chrome abandonne vers 4 s) */
  pageWait: 2500,
} as const

/** Vrai si la personne a demandé moins d'animations dans son téléphone. */
export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Passages en fondu possibles : navigateur compatible (View Transitions) et animations non réduites. */
export const canViewTransition = () =>
  typeof document !== 'undefined' && 'startViewTransition' in document && !reducedMotion()
