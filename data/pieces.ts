/**
 * Une page par pièce : /tableau-salon, /tableau-chambre, /affiche-cuisine. On cherche plus souvent un tableau pour un
 * mur que pour un mot. Titres choisis d'après ce que les gens tapent (relevé du 24/12/2026).
 * Largeurs : les deux tiers du meuble environ, 5 cm entre deux cadres, 15 à 20 cm au-dessus du dossier (guides de
 * décoration lus le 24/12/2026). Mesures sans les cadres. Aucune promesse, rien que l'on ne vende pas.
 */
import { getAffiche } from './affiches'
import { listedProducts } from './products'
import { eur } from '@/lib/format'

/** Les prix cités dans les textes suivent le catalogue : le tableau d'un mot le plus cher, à la dizaine du dessus, et une affiche de 50 × 70 cm */
const UN_MOT = Math.ceil(Math.max(...listedProducts().filter((p) => !p.isBundle).map((p) => p.prices['30x40']!.single)) / 10) * 10
const GRANDE = eur(getAffiche('alhamdulillah')!.prices['50x70']!.single)

export interface Room {
  path: string
  h1: string
  /** Titre pour Google : les mots que les gens tapent */
  seo: string
  desc: string
  /** Le moment vécu */
  sub: string
  intro: string
  image: { src: string; alt: string; width: number; height: number; focus?: string; /** L'affiche ou le lot que l'on voit : une photo montre un cadre, l'affiche se vend sans */ product?: string }
  /** « Un tableau pour le salon », sur les pages des autres pièces */
  link: string
  /** Dans le pied de page */
  short: string
  /** Première gamme montrée. Les tableaux encadrés et les affiches ne se mélangent jamais dans une même rangée. */
  first: 'tableaux' | 'affiches'
  framed?: { title: string; sub: string; ids: string[]; more: [string, string] }
  posters: { title: string; sub: string; slugs: string[]; more: [string, string] }
  sizes: { title: string; sub: string; rows: [string, string][]; note: string; plan?: boolean }
  tips: { title: string; sub?: string; list: [string, string][]; /** Juste après la première rangée de produits */ early?: boolean }
  /** La couleur des tissus, et l'affiche qui va avec */
  colors?: {
    title: string
    sub: string
    photos: { src: string; name: string; alt: string }[]
    note: string
    rows: { name: string; hex: string; slug: string; text: string }[]
  }
  faq: [string, string][]
}

export const SALON: Room = {
  path: '/tableau-salon',
  h1: 'Un tableau pour un salon marocain, oriental ou moderne',
  seo: 'Tableau salon marocain, oriental ou moderne',
  desc: 'Quel tableau au-dessus du canapé ? La bonne taille, que choisir dans un salon marocain, des trios de calligraphie arabe déjà encadrés et de grandes affiches.',
  sub: 'C’est le mur que vos invités regardent pendant tout le thé.',
  intro: 'Un seul petit cadre s’y perd. Trois tableaux ensemble ou une grande affiche, et le mur est fini.',
  image: {
    src: '/images/pieces/salon-marocain-bordeaux.webp',
    alt: 'Salon marocain avec banquettes bordeaux, table ronde et plateau à thé : trois affiches de calligraphie arabe encadrées au mur, Ayat al-Kursi, Hasbunallah et Ar-Rahman',
    width: 1254,
    height: 1254,
    product: 'trio-versets',
  },
  link: 'Un tableau pour le salon',
  short: 'Tableau pour le salon',
  first: 'tableaux',
  framed: {
    title: 'Déjà encadrés',
    sub: 'Des tableaux de 30 × 40 cm livrés dans leur cadre en bois, noyer ou naturel.',
    ids: ['trio-chukr-sabr-hubb', 'trio-bismillah', 'trio-aquarelle', 'duo-bismillah'],
    more: ['/boutique/lots', 'Tous les trios et duos'],
  },
  posters: {
    title: 'En grand, sans cadre',
    sub: 'Des affiches jusqu’à 61 × 91 cm. Le papier seul, à mettre dans votre cadre.',
    slugs: ['makkah', 'trio-versets', 'alhamdulillah', 'ayat-al-kursi', 'trio-nour-rahma-sabr', 'ar-rahman'],
    more: ['/affiches', 'Toutes les affiches'],
  },
  sizes: {
    title: 'Quelle taille au-dessus du canapé ou de la banquette ?',
    sub: 'Visez les deux tiers de sa largeur, à peu près. Ici, trois affiches de 61 × 91 cm.',
    plan: true,
    rows: [
      ['Canapé de 1,60 m', 'Un trio encadré, 30 × 40 cm : un peu plus d’un mètre.'],
      ['Canapé de 2 m', 'Trois affiches de 40 × 50 cm : 1,30 m.'],
      ['Canapé de 2,50 m', 'Trois affiches de 50 × 70 cm : 1,60 m.'],
      ['Banquette de 3 m', 'Trois affiches de 61 × 91 cm : 1,93 m.'],
    ],
    note: 'Avec 5 cm entre deux cadres, la largeur de trois doigts. Laissez 15 à 20 cm entre le haut des coussins et le bas du cadre : plus haut, il flotte.',
  },
  tips: {
    title: 'Dans un salon marocain',
    sub: 'Les banquettes, les sedari, font le tour de la pièce, et chaque mur réclame quelque chose.',
    early: true,
    list: [
      ['Un seul mur', 'Celui que l’on voit en entrant. Les autres restent vides, et la pièce respire.'],
      ['Le milieu du mur', 'Centrez le trio sur le mur, pas sur la banquette. Mesurez à partir du haut des coussins, pas de l’assise.'],
      ['Plus bas que dans un couloir', 'On regarde ce mur assis, et une banquette est plus basse qu’un canapé. Le milieu du cadre à 1,40 m du sol environ, au lieu de 1,50 m.'],
      ['Des tissus à motifs', 'Un fond uni et une seule couleur. Les lettres se lisent, les coussins gardent leurs dessins.'],
      ['Du bois foncé, des tissus dorés', 'Avec le bois foncé, le cadre en noyer. Avec des tissus dorés, le trio à fond pêche, dans les mêmes tons chauds.'],
    ],
  },
  colors: {
    title: 'Quelle couleur avec vos banquettes ?',
    sub: 'Reprenez une couleur du tissu, une seule. Le reste du dessin fait contraste.',
    photos: [
      { src: '/images/pieces/salon-marocain-creme.webp', name: 'Crème et bordeaux', alt: 'Salon marocain crème, coussins bordeaux et sable, trois affiches de calligraphie arabe au-dessus de la banquette' },
      { src: '/images/pieces/salon-marocain-vert.webp', name: 'Ivoire et vert émeraude', alt: 'Salon marocain ivoire, coussins vert émeraude, trois affiches de calligraphie arabe en cadre noir' },
      { src: '/images/pieces/salon-marocain-dore.webp', name: 'Sable et vieil or', alt: 'Salon marocain couleur sable, coussins vieil or, trois affiches de calligraphie arabe en cadre de bois clair' },
    ],
    note: 'Du bleu, du rouge, du vert, du doré : Les trois versets vont avec presque tous les tissus. Voici ce qui va avec un seul.',
    rows: [
      { name: 'Rouge bordeaux', hex: '#7A1F2B', slug: 'ahlan-wa-sahlan', text: 'sept tissus anciens, rouges, bruns et dorés.' },
      { name: 'Vert émeraude', hex: '#0F6B4F', slug: 'sabr', text: 'des lettres ivoire sur un fond vert.' },
      { name: 'Sable et doré', hex: '#CDAE72', slug: 'alhamdulillah', text: 'une mosaïque claire, bordée de bleu.' },
      { name: 'Bleu nuit', hex: '#1F4A63', slug: 'alhamdulillah-nuit', text: 'la même mosaïque, en bleu de nuit.' },
      { name: 'Terracotta', hex: '#B9603F', slug: 'darna', text: 'une fenêtre en fer forgé, et « chez nous » écrit dedans.' },
      { name: 'Blanc ou gris', hex: '#E9E6E0', slug: 'makkah', text: 'sept cercles d’écriture autour de la Kaaba, sur fond blanc.' },
    ],
  },
  faq: [
    [
      'Quel tableau islamique moderne pour moins de 50 € ?',
      `Un mot seul, déjà encadré : Allahu Akbar, Subhanallah, Bismillah ou Sabr, en 30 × 40 cm, à moins de ${UN_MOT} €, cadre et livraison compris. Ou une affiche sans cadre de 50 × 70 cm, à ${GRANDE} : Alhamdulillah, Makkah ou Ayat al-Kursi.`,
    ],
    [
      'Un grand tableau ou plusieurs ?',
      'Une grande affiche remplit un mur étroit à elle seule. Au-dessus d’un canapé, plusieurs cadres assortis couvrent mieux la largeur, et on peut en changer un sans refaire toute la déco du mur.',
    ],
    ['Et dans un salon moderne ?', 'Un seul mot sur un fond clair, avec du vide autour : Sabr, Hubb ou Hulm. Le cadre en bois naturel va avec des meubles clairs.'],
    [
      'Dans quel ordre accrocher un trio ?',
      'Celui que vous aimez : les trois mots ne forment pas une phrase. Pour suivre l’arabe, commencez par la droite. Et plantez d’abord le clou du milieu, les deux autres suivent.',
    ],
    [
      'Peut-on accrocher un verset dans le salon ?',
      'Les avis diffèrent. Certains savants l’acceptent comme un rappel, dans un endroit propre et respecté ; d’autres le déconseillent. Demandez à votre imam. Si vous hésitez, un mot comme Salam ou Sabr va partout.',
    ],
  ],
}

export const CHAMBRE: Room = {
  path: '/tableau-chambre',
  h1: 'Un tableau pour la chambre',
  seo: 'Tableau chambre adulte ou enfant, en calligraphie arabe',
  desc: 'Quel tableau au-dessus du lit ? La bonne largeur, un mot pour une chambre à deux, un autre pour un enfant, et ce que l’on n’accroche pas au-dessus d’un bébé.',
  sub: 'C’est le dernier mur que l’on voit avant d’éteindre.',
  intro: 'On décore l’entrée pour les invités et le salon pour la famille. La chambre passe toujours en dernier.',
  image: {
    src: '/images/affiches/duo-hubb-rahma-1.webp',
    alt: 'Deux affiches de calligraphie arabe au-dessus d’un lit : Hubb, l’amour, et Rahma, la miséricorde',
    width: 1254,
    height: 1254,
  },
  link: 'Un tableau pour la chambre',
  short: 'Tableau pour la chambre',
  first: 'tableaux',
  framed: {
    title: 'Déjà encadrés',
    sub: 'Un mot par tableau, 30 × 40 cm, dans son cadre en bois.',
    ids: ['hubb', 'hulm', 'salam', 'sabr'],
    more: ['/boutique', 'Tous les tableaux'],
  },
  posters: {
    title: 'En affiche, sans cadre',
    sub: 'Le papier seul, en cinq tailles.',
    slugs: ['duo-hubb-rahma', 'ayat-al-kursi', 'alhamdulillah-nuit', 'waw', 'doua', 'nour'],
    more: ['/affiches', 'Toutes les affiches'],
  },
  sizes: {
    title: 'Quelle taille au-dessus du lit ?',
    sub: 'Entre la moitié et les deux tiers du lit.',
    rows: [
      ['Lit de 1,40 m', 'Deux tableaux encadrés de 30 × 40 cm : environ 75 cm.'],
      ['Lit de 1,60 m', 'Deux affiches de 50 × 70 cm : 1,05 m.'],
      ['Lit de 1,80 m', 'Un trio encadré, 30 × 40 cm : un peu plus d’un mètre.'],
      ['Chambre d’enfant', 'Un seul tableau de 30 × 40 cm, face au lit.'],
    ],
    note: 'Comptez 15 à 20 cm au-dessus de la tête de lit. Si vous lisez assis contre le mur, votre tête ne doit pas toucher le cadre.',
  },
  tips: {
    title: 'Quel mot pour quelle chambre ?',
    list: [
      ['Une chambre à deux', 'Hubb, l’amour, et Sabr, la patience. Deux tableaux de la même taille et des mêmes couleurs.'],
      ['Une chambre d’enfant', 'Hulm, le rêve, ou Nour, la lumière. Un mot court, que l’on finit par savoir lire.'],
      ['Près d’un lit de bébé', 'Sur le mur d’en face, jamais au-dessus : le bébé voit le mot, et rien ne peut tomber dans le lit.'],
      ['Pour le soir', 'Ayat al-Kursi, le verset du Trône, que beaucoup récitent avant de dormir. L’affiche le donne en entier.'],
    ],
  },
  faq: [
    [
      'Un verset peut-il aller dans une chambre ?',
      'Beaucoup de familles le font, en hauteur et dans un endroit propre. Si vous hésitez, un mot comme Hubb ou Salam va partout.',
    ],
    [
      'Comment accrocher sans percer ?',
      'Une affiche dans un cadre léger tient avec des languettes adhésives. Le poids qu’elles supportent est écrit sur le paquet : pesez le cadre avant. Au-dessus d’un lit, préférez un clou.',
    ],
    ['Quelles couleurs près du lit ?', 'Un fond clair, ou un bleu nuit comme Alhamdulillah, la nuit. En affiche, Hubb est rouge : à côté du bleu de Rahma, il s’adoucit.'],
  ],
}

export const CUISINE: Room = {
  path: '/affiche-cuisine',
  h1: 'Une affiche pour la cuisine',
  seo: 'Affiche cuisine originale, fruits en calligraphie arabe',
  desc: 'Grenade, figue, olive, raisin : des affiches de cuisine où les points des lettres arabes sont des fruits. Sans cadre, cinq tailles, et où les accrocher.',
  sub: 'La pièce où l’on passe le plus de temps, et le mur que l’on oublie.',
  intro: 'En arabe, beaucoup de lettres portent des points. Ici, ce sont des fruits : une grenade ouverte, cinq figues, six olives, un grain et sa grappe.',
  image: {
    src: '/images/affiches/lot-verger-1.webp',
    alt: 'Quatre affiches de cuisine en calligraphie arabe au-dessus d’une table : grenade, figue, olive et raisin',
    width: 1254,
    height: 1254,
  },
  link: 'Une affiche pour la cuisine',
  short: 'Affiche pour la cuisine',
  first: 'affiches',
  posters: {
    title: 'Les quatre fruits',
    sub: 'Seuls, à deux ou tous les quatre. Le papier seul, sans cadre.',
    slugs: ['lot-verger', 'grenade', 'figue', 'olive', 'raisin', 'duo-figue-olive'],
    more: ['/affiches', 'Toutes les affiches'],
  },
  sizes: {
    title: 'Quelle taille dans une cuisine ?',
    sub: 'Mesurez le mur entre les placards avant de choisir.',
    rows: [
      ['Entre deux placards', 'Une affiche de 21 × 30 cm, la taille d’une feuille A4.'],
      ['Face à la table', 'Une affiche de 40 × 50 cm, ou deux de 30 × 42 cm : 65 cm.'],
      ['Les quatre en ligne', 'En 21 × 30 cm : 99 cm de mur.'],
      ['Les quatre en carré', 'En 30 × 42 cm : 65 cm de large, 89 cm de haut.'],
    ],
    note: 'Avec 5 cm entre deux affiches, sans compter les cadres.',
  },
  tips: {
    title: 'Où l’accrocher',
    list: [
      ['Loin des plaques et de l’évier', 'La vapeur et la graisse finissent par marquer le papier. Prenez le mur d’en face, ou celui de la table.'],
      ['À la hauteur d’une personne assise', 'Face à la table, le milieu de l’affiche à 1,20 m du sol environ. On la regarde en mangeant.'],
      ['Dans un cadre avec une vitre', 'Un coup de chiffon suffit. Vérifiez seulement que le liquide ne coule pas dans le cadre.'],
      ['Une seule couleur à rappeler', 'Un torchon vert avec l’olive, un bol rouge avec la grenade. Le reste peut rester blanc.'],
    ],
  },
  faq: [
    ['Que veulent dire les mots ?', 'Rummân : la grenade. Tîn : la figue. Zaytûn : l’olive. Inab : le raisin.'],
    [
      'Ces fruits sont-ils dans le Coran ?',
      'Oui, les quatre. Un court verset est écrit à côté de chaque fruit, avec sa traduction. La sourate 95 commence par la figue et l’olive.',
    ],
    ['Le cadre est-il fourni ?', 'Non, ces affiches sont vendues sans cadre, dans des tailles que l’on trouve facilement en magasin.'],
    ['Vont-elles dans une cuisine moderne ?', 'Oui : un fond clair, une écriture noire et un fruit en couleur.'],
  ],
}

export const PIECES = [SALON, CHAMBRE, CUISINE]
