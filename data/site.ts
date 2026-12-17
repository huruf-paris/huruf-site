import type { FilmKey, Tag, Wood } from './products'

/** Les deux teintes de cadre, au même prix. `label` part aussi dans la commande. */
export const WOODS: Record<Wood, { label: string; desc: string; swatch: string }> = {
  noyer: { label: 'Noyer', desc: 'Brun, veiné', swatch: '/images/bois-noyer.webp' },
  naturel: { label: 'Bois naturel', desc: 'Clair, blond', swatch: '/images/bois-naturel.webp' },
}
export const WOOD_KEYS: Wood[] = ['noyer', 'naturel']
export const DEFAULT_WOOD: Wood = 'noyer'

/** Retrouve la teinte à partir du nom enregistré dans le panier. */
export function woodFromLabel(label: string | undefined): Wood {
  return label === WOODS.naturel.label ? 'naturel' : 'noyer'
}

/** Films du studio. `slug` = fiche du tableau montré dans le film. */
export const FILMS: Record<FilmKey, { title: string; slug?: string }> = {
  accueil: { title: 'Hubb dans son cadre noyer', slug: 'hubb-amour' },
  montage: { title: 'Le montage', slug: 'sabr-patience' },
  tournante: { title: 'La scène tournante' },
  trio: { title: 'Un, deux, trois', slug: 'trio-chukr-sabr-hubb' },
  journee: { title: 'Du matin au soir', slug: 'hulm-reve' },
}
export const HOME_FILMS: FilmKey[] = ['montage', 'tournante', 'trio', 'journee']
export const filmSrc = (k: FilmKey) => `/films/${k}.mp4`
export const filmPoster = (k: FilmKey) => `/films/${k}.webp`

/** Filtres de la boutique */
export const CATEGORIES: [Tag | 'tous', string][] = [
  ['tous', 'Tous'],
  ['seul', 'Tableaux seuls'],
  ['lot', 'Lots de 2 ou 3'],
  ['mini', 'Minimalistes'],
  ['dore', 'Dorés'],
  ['aqua', 'Aquarelles'],
]

/** Avis réels (dates fixes, mois et année). Pas de nombre d'avis ni de note moyenne. */
export interface Review {
  q: string
  a: string
  d: string
  src?: string
}
export const REVIEWS: Review[] = [
  { q: 'Acheté en cadeau pour ma mère, elle a adoré. La calligraphie est vraiment belle.', a: 'Karim M.', d: 'Juin 2026' },
  {
    q: 'Jolie tableau, livraison rapide, très contente de ma commande. Je vous le recommande…',
    a: 'Anlabati Moussa',
    d: 'Juin 2026',
    src: 'Google',
  },
  { q: 'Très beau tableau, rapport qualité prix très intéressant.', a: 'N.', d: 'Juin 2026' },
  { q: 'Vendeur sympa et réactif. Produit parfaitement conforme.', a: 'clem4475', d: '2025', src: 'Vinted' },
  { q: 'Parfait, très satisfait, professionnel et soigné, envoi rapide.', a: 'Naomie P.', d: 'Mars 2026' },
  { q: 'Merci parfait et très bien emballé !', a: 'Z.', d: 'Avril 2026' },
  { q: 'Parfait, merci pour l’envoi rapide.', a: 'sewiwine95', d: '2025', src: 'Vinted' },
]

/** Questions de l'accueil (les mêmes réponses que la page Questions) */
export const HOME_FAQ: [string, string][] = [
  ['Le cadre est-il inclus ?', 'Oui. Chaque tableau arrive dans son cadre. Vous choisissez la teinte : noyer ou bois naturel, au même prix.'],
  ['Quand ma commande part-elle ?', 'Comptez 3 à 5 jours ouvrés avant l’expédition. Vous recevez ensuite un email avec le numéro de suivi.'],
  ['La livraison est-elle offerte ?', 'Oui, sur toutes les commandes, sans minimum d’achat.'],
  ['Comment marche la remise de 10 % ?', 'Dès 2 articles dans le panier, 10 % sont retirés du total automatiquement. Un lot compte pour un article.'],
  ['Puis-je retourner un tableau ?', 'Oui. Vous avez 14 jours après réception pour nous le retourner, dans son emballage d’origine et en parfait état.'],
  ['Et s’il arrive abîmé ?', 'Écrivez-nous dans les 48 heures avec des photos du colis et du tableau : nous vous envoyons un tableau de remplacement sans frais.'],
]

/** Rappels du menu */
export const MENU_KEYS: ['truck' | 'clock' | 'back' | 'lock', string][] = [
  ['truck', 'Livraison offerte'],
  ['clock', 'Expédié sous 3 à 5 jours ouvrés'],
  ['back', 'Retour sous 14 jours'],
  ['lock', 'Paiement sécurisé par carte'],
]

export const CONTACT_EMAIL = 'contact@huruf-paris.fr'
export const WELCOME_CODE = 'HURUF10'

export const SOCIALS = {
  instagram: 'https://www.instagram.com/huruf.paris',
  tiktok: 'https://www.tiktok.com/@huruf.paris',
  pinterest: 'https://fr.pinterest.com/huruf_paris/',
}
