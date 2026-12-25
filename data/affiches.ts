import type { Format, FormatPrice, PosterInfo, Product } from './products'

/**
 * Les affiches sans cadre : une gamme à part, jamais mélangée avec les tableaux encadrés. Leur page est
 * /affiches, leurs fiches sont /affiches/<slug> ; elles n'entrent dans aucune liste de tableaux
 * (data/catalog.ts réunit les deux pour le panier, le paiement et les mails).
 *
 * La première photo d'une affiche est sa couverture.
 *
 * Seuls des types sont importés ici : scripts/stripe-images.mjs lit ce fichier tout seul.
 */

/** Un lot coûte toujours moins que ses affiches prises à part avec la remise dès 2 articles. */
const row = (...p: [number, number, number, number, number]): Partial<Record<Format, FormatPrice>> => ({
  '21x30': { single: p[0] },
  '30x42': { single: p[1] },
  '40x50': { single: p[2] },
  '50x70': { single: p[3] },
  '61x91': { single: p[4] },
})
const PRICES = {
  1: row(17.99, 24.99, 32.99, 44.99, 64.99),
  2: row(30.99, 42.99, 56.99, 77.99, 112.99),
  3: row(42.99, 59.99, 79.99, 109.99, 159.99),
  4: row(54.99, 77.99, 99.99, 139.99, 199.99),
}

/** Le papier des affiches. Pour en changer : ces lignes, la fiche et les questions suivent (et data/impression.ts). */
export const PAPER = {
  sheet: 'Papier photo épais, 200 g',
  where: 'en France',
}

/** Une image qui n'est pas entièrement dessinée par nous : la fiche dit d'où elle vient (Why, Details, Compare) */
export const ORIGINS: Record<NonNullable<PosterInfo['origin']>, { one: string; many: string; made: string; row: [string, string] }> = {
  fruits: {
    one: 'Nous l’avons composée autour d’un fruit peint il y a environ un siècle.',
    many: 'Nous les avons composées autour de fruits peints il y a environ un siècle.',
    made: 'Composé chez Hurûf, avec des aquarelles botaniques d’il y a environ un siècle.',
    row: ['Les fruits', 'aquarelles anciennes'],
  },
  tissus: {
    one: 'Nous l’avons composée avec sept tissus anciens, conservés dans un musée.',
    many: 'Nous les avons composées avec des tissus anciens, conservés dans un musée.',
    made: 'Composé chez Hurûf, avec les photos de sept tissus anciens d’un musée.',
    row: ['Les tissus', 'anciens, d’un musée'],
  },
}

/** À quoi sert chaque taille, sous le choix de la fiche */
export const SIZE_NOTES: Partial<Record<Format, string>> = {
  '21x30': 'Format A4, pour une étagère ou un bureau.',
  '30x42': 'Format A3, pour un cadre A3 (30 × 42 cm).',
  '40x50': 'Pour une entrée ou un petit mur.',
  '50x70': 'Au-dessus d’un canapé ou d’un lit.',
  '61x91': 'La plus grande, pour un mur vide.',
}

/** Quelle taille pour quel endroit : le guide de la fiche (SizeGuide.tsx). 28 signes au plus, un seul rang sur téléphone */
export const SIZE_PLACES: Partial<Record<Format, string>> = {
  '21x30': 'Sur une étagère, un bureau',
  '30x42': 'Dans une entrée, un couloir',
  '40x50': 'Au-dessus d’une commode',
  '50x70': 'Au-dessus d’un canapé, d’un lit',
  '61x91': 'Seule, sur un grand mur',
}

interface Sheet {
  slug: string
  name: string
  /** Le mot arabe, affiché à côté du nom. Vide pour un lot. */
  ar?: string
  subtitle: string
  /** Un seul rang sur téléphone : 44 caractères au plus */
  hook: string
  seo: string
  /** Une phrase de plus pour Google, avant l'explication du dessin */
  intro: string
  /**
   * Un moment vécu avant le dessin, dans le même bloc que les tableaux : une phrase que l'on se dit, la scène,
   * puis le mot qui répond. Jamais d'effet promis, et jamais la même phrase qu'ailleurs dans la boutique.
   */
  say: string
  scene: string
  answer: string
  /** La photo de ce moment, de 1 à 4 : on doit y voir la pièce dont parle la phrase */
  room: 1 | 2 | 3 | 4
  /** Le dessin en une ligne, pour « Détails de l'article » */
  look: string
  /** Ce que raconte le dessin, sous « Pourquoi ce mot ? » */
  idea: string
  why: string
  topic?: string
  says?: PosterInfo['says']
  guide?: PosterInfo['guide']
  gift: string
  place: string
  /** Les dates de « Pourquoi maintenant ? » (data/moments.ts) */
  moments: string[]
  family: PosterInfo['family']
  /** Quand l'image n'est pas entièrement dessinée par nous. Le verger : toujours « fruits » */
  origin?: PosterInfo['origin']
  /** Lot : les affiches qu'il contient, de gauche à droite */
  of?: string[]
  /** Photos prêtes dans public/images/affiches. Zéro : la fiche attend ses photos et ne se montre pas. */
  shots: number
}

const SHEETS: Sheet[] = [
  // ── Les mots ──
  {
    slug: 'nour',
    name: 'Nour',
    ar: 'نور',
    subtitle: 'La lumière',
    hook: 'La lumière, pour une pièce ou un prénom.',
    seo: 'Affiche islam Nour, la lumière, calligraphie arabe',
    intro: 'Nour veut dire la lumière.',
    say: 'Cette pièce manque de lumière.',
    scene: 'Midi, et la lampe est déjà allumée. On n’y reste jamais longtemps.',
    answer: 'Au mur, un soleil se lève\u00a0: Nour.',
    room: 3,
    look: 'Le point est devenu un soleil',
    idea: 'La première lettre de Nour porte un point. Ici, c’est un soleil qui se lève derrière le mot, et sa lumière va jusqu’au bord de la feuille.',
    why: 'Nour veut dire la lumière. C’est aussi un prénom. Au mur d’une chambre d’enfant, c’est le sien\u00a0; ailleurs, c’est un peu de jour en plus.',
    gift: 'Une naissance, ou une personne qui s’appelle Nour',
    place: 'Une chambre d’enfant, une entrée un peu sombre',
    moments: ['ramadan', 'aid'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'rahma',
    name: 'Rahma',
    ar: 'رحمة',
    subtitle: 'La miséricorde',
    hook: 'La miséricorde, comme une pluie.',
    seo: 'Affiche islam Rahma, la miséricorde, calligraphie arabe',
    intro: 'Rahma veut dire la miséricorde.',
    say: 'Je ne me pardonne rien.',
    scene: 'Minuit passé. Vous repensez à une phrase dite trop vite, il y a des années.',
    answer: 'Au mur, un mot plus doux\u00a0: Rahma.',
    room: 3,
    look: 'Les deux points sont deux gouttes',
    idea: 'Il pleut sur toute l’affiche, et les deux points du mot sont les deux dernières gouttes. Le Coran parle de la pluie qui descend quand on ne l’espérait plus, et de la miséricorde qui se répand (sourate 42, verset 28).',
    why: 'Rahma veut dire la miséricorde. Ar-Rahman et ar-Rahim viennent de la même racine\u00a0: on les prononce chaque jour, avant de manger ou de prendre la route.',
    gift: 'Une mère, une personne dans la peine',
    place: 'Un salon, une chambre',
    moments: ['ramadan', 'aid', 'meres'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'sabr',
    name: 'Sabr',
    ar: 'صبر',
    subtitle: 'La patience',
    hook: 'La patience, quand l’attente est longue.',
    seo: 'Affiche islam Sabr, la patience en calligraphie arabe',
    intro: 'Sabr veut dire la patience.',
    say: 'J’attends une réponse qui ne vient pas.',
    scene: 'La boîte aux lettres, le téléphone, encore la boîte aux lettres. Rien aujourd’hui.',
    answer: 'Un mot attend avec vous\u00a0: Sabr.',
    room: 2,
    look: 'Le point tombe, l’eau s’ouvre',
    idea: 'Le point de Sabr tombe dans l’eau, et les cercles s’élargissent jusqu’au bord de la feuille. C’est lent et c’est calme, comme le mot.',
    why: 'Sabr veut dire la patience. C’est le mot que l’on se répète quand une guérison tarde, quand les jours meilleurs se font attendre.',
    gift: 'Une personne qui attend des jours meilleurs',
    place: 'Un bureau, une entrée',
    moments: ['ramadan', 'aid'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'chukr',
    name: 'Chukr',
    ar: 'شكر',
    subtitle: 'La gratitude',
    hook: 'Un merci qui reste au mur.',
    seo: 'Affiche Chukr (shukr), la gratitude, calligraphie arabe',
    intro: 'Chukr veut dire la gratitude.',
    say: 'J’offre toujours des fleurs.',
    scene: 'Elles sont belles le samedi. Le samedi suivant, on vide le vase.',
    answer: 'Celles-ci restent, et elles disent merci\u00a0: Chukr.',
    room: 1,
    look: 'Les trois points ont fleuri',
    idea: 'La première lettre de Chukr porte trois points. Ici, ce sont trois fleurs, du corail au bordeaux.',
    why: 'Chukr veut dire la gratitude. On dit merci vite, sur le pas de la porte. Au mur, il reste dit.',
    gift: 'Des parents, une amie, une personne qui a aidé',
    place: 'Une cuisine, une entrée',
    moments: ['ramadan', 'aid', 'meres'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'hubb',
    name: 'Hubb',
    ar: 'حب',
    subtitle: 'L’amour',
    hook: 'L’amour, qui commence par une graine.',
    seo: 'Affiche Hubb, l’amour en calligraphie arabe',
    intro: 'Hubb veut dire l’amour.',
    say: 'On se croise plus qu’on ne se voit.',
    scene: 'L’un rentre, l’autre part. Sur le frigo, un mot\u00a0: acheter du lait.',
    answer: 'Près du lit, un autre mot\u00a0: Hubb.',
    room: 4,
    look: 'Le point est une graine',
    idea: 'Sans les voyelles, « amour » et « graines » s’écrivent pareil en arabe. Le point de Hubb est donc une graine, au milieu de 700 autres : dans le Coran, un seul grain en donne 700 (sourate 2, verset 261).',
    why: 'Hubb veut dire l’amour. Au mur d’une chambre ou d’un salon, il le dit à votre place, tous les jours.',
    gift: 'Des mariés, votre moitié',
    place: 'Une chambre à deux, un salon',
    moments: ['ramadan', 'aid', 'meres'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'tawakkul',
    name: 'Tawakkul',
    ar: 'توكل',
    subtitle: 'La confiance en Dieu',
    hook: 'La confiance en Dieu, et on se lance.',
    seo: 'Affiche Tawakkul, confiance en Dieu, calligraphie arabe',
    intro: 'Tawakkul veut dire la confiance en Dieu.',
    say: 'J’ai peur de me lancer.',
    scene: 'Le dossier est prêt, la valise aussi. Il ne reste qu’à dire oui.',
    answer: 'Vous avez fait votre part. Pour la suite\u00a0: Tawakkul.',
    room: 2,
    look: 'Les deux points s’envolent',
    idea: 'Les deux points du mot partent comme un vol d’oiseaux. Un hadith prend les oiseaux en exemple de cette confiance : ils partent le matin le ventre vide, et reviennent le soir rassasiés (Tirmidhi, 2344).',
    why: 'Tawakkul veut dire la confiance en Dieu. On se prépare de son mieux, puis on s’en remet à Lui.',
    gift: 'Un départ, un examen, un nouveau travail',
    place: 'Un bureau, une chambre d’étudiant',
    moments: ['ramadan', 'aid'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'alhamdulillah',
    name: 'Alhamdulillah',
    ar: 'الحمد لله',
    subtitle: 'La louange est à Allah',
    hook: 'La louange à Allah, pierre après pierre.',
    seo: 'Affiche Alhamdulillah en mosaïque, calligraphie arabe',
    intro: 'Alhamdulillah, la louange est à Allah : une mosaïque dessinée, avec 33 pierres dorées.',
    say: 'Ça va\u00a0?',
    scene: '«\u00a0Hamdoullah.\u00a0» On répond avant même d’y penser. Les jours où ça va, et les autres aussi.',
    answer: 'Alhamdulillah. Cette fois, on prend le temps de le lire.',
    room: 1,
    look: 'Une mosaïque dessinée, avec 33 pierres dorées',
    idea: 'Les pierres suivent les lettres, rang après rang, comme l’eau autour d’un rocher. Cherchez bien\u00a0: 33 sont dorées. C’est le nombre de fois où l’on dit Alhamdulillah après la prière (Mouslim, 597). C’est une affiche en papier\u00a0: les pierres et l’or sont dessinés, puis imprimés.',
    why: 'La Fatiha s’ouvre avec ces mots, juste après le bismillah. Et dans la vie de tous les jours, c’est la réponse à presque toutes les questions.',
    topic: 'ces mots',
    says: [{ q: 'La louange est à Allah, Seigneur des mondes.', from: 'Coran, sourate 1, verset 2' }],
    gift: 'Une personne qui répond toujours «\u00a0hamdoullah\u00a0»',
    place: 'Un salon, une salle à manger, en hauteur',
    moments: ['ramadan', 'aid', 'meres'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'alhamdulillah-nuit',
    name: 'Alhamdulillah, la nuit',
    ar: 'الحمد لله',
    subtitle: 'La louange est à Allah',
    hook: 'Le soir, on compte ce qui va.',
    seo: 'Affiche Alhamdulillah bleu nuit, calligraphie arabe',
    intro: 'Alhamdulillah en lettres ivoire sur un bleu de nuit, avec 33 pierres dorées.',
    say: 'On a de la chance, quand même.',
    scene: 'La maison est enfin calme. On repense à la journée et, pour une fois, on compte ce qui a marché.',
    answer: 'Alhamdulillah. Il y a 33 pierres dorées pour compter avec vous.',
    room: 3,
    look: 'Une mosaïque dessinée, claire sur un bleu de nuit',
    idea: 'Le fond est d’un bleu profond, les lettres sont couleur ivoire, et les pierres dorées se voient comme des étoiles. Il y en a 33, le nombre de fois où l’on dit Alhamdulillah après la prière (Mouslim, 597). C’est une affiche en papier\u00a0: les pierres et l’or sont dessinés, puis imprimés. La même mosaïque existe aussi en clair, si votre mur est déjà foncé.',
    why: 'La Fatiha s’ouvre avec ces mots, juste après le bismillah. On les dit le matin, à table, et le soir avant d’éteindre.',
    topic: 'ces mots',
    says: [{ q: 'La louange est à Allah, Seigneur des mondes.', from: 'Coran, sourate 1, verset 2' }],
    gift: 'Un couple qui s’installe, une personne qui aime les couleurs profondes',
    place: 'Une chambre, un salon au mur clair, en hauteur',
    moments: ['ramadan', 'aid', 'meres'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'ramadan',
    name: 'Ramadan',
    ar: 'رمضان',
    subtitle: 'Trente nuits, trente lunes',
    hook: 'Une lune par nuit, jusqu’à l’Aïd.',
    seo: 'Affiche Ramadan, décoration murale aux trente lunes',
    intro: 'Trente nuits, trente lunes : le mois de Ramadan sur une affiche, à suivre chaque soir.',
    say: 'C’est encore dans combien de jours\u00a0?',
    scene: 'Les enfants posent la question tous les soirs. On ouvre la fenêtre, et on cherche la lune.',
    answer: 'Montrez-leur celle de ce soir\u00a0: Ramadan.',
    room: 3,
    look: 'Trente lunes, de droite à gauche',
    idea: 'Le mois commence en haut à droite, par un fil de lune, et se lit dans le sens de l’arabe. La lune grossit, elle est pleine au milieu, puis elle s’amincit. La trentième est éteinte\u00a0: c’est le soir où l’on cherche le croissant. Selon ce que l’on voit, le mois a vingt-neuf ou trente nuits.',
    why: 'Chaque soir, on montre aux enfants la lune de la nuit. Après l’Aïd, l’affiche peut rester au mur\u00a0: ce sont les lunes de tous les mois.',
    topic: 'trente lunes',
    guide: ['/calligraphie-arabe#maghribi', 'Reconnaître le maghribi et six autres styles'],
    gift: 'Une famille, des enfants qui jeûnent pour la première fois',
    place: 'Une salle à manger, une entrée, une chambre d’enfant',
    moments: ['ramadan'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'ahlan-wa-sahlan',
    name: 'Ahlan wa sahlan',
    ar: 'أهلا وسهلا',
    subtitle: 'Bienvenue',
    hook: 'Bienvenue, comme on le dit à la maison.',
    seo: 'Affiche Ahlan wa sahlan, bienvenue en arabe',
    intro: 'Ahlan wa sahlan, bienvenue en arabe, sur sept tissus anciens. Une affiche pour l’entrée.',
    say: 'Ils arrivent dans cinq minutes.',
    scene: 'Le thé est prêt, les coussins sont en place, et tout ce qui traînait est dans la chambre du fond. Ça sonne.',
    answer: 'Ahlan wa sahlan. Faites comme chez vous.',
    room: 2,
    look: 'Sept tissus anciens et un mot brodé, imprimés sur papier',
    idea: 'Une broderie de Chefchaouen, une autre de Fès, un rideau de Djerba, un brocart de Bursa\u00a0: nous avons assemblé des tissus de musée comme on garde les beaux morceaux de la famille, et le mot est écrit dessus, dans une écriture du Maghreb. C’est une affiche en papier\u00a0: les tissus et la broderie sont imprimés.',
    why: 'Ahl veut dire la famille, sahl le sol facile sous les pas. En entier, la formule dit à peu près ceci\u00a0: vous voilà chez les vôtres, et le chemin est facile.',
    topic: 'ces mots',
    guide: ['/calligraphie-arabe#maghribi', 'Reconnaître le maghribi et six autres styles'],
    gift: 'Une famille qui a toujours une assiette de plus, un emménagement',
    place: 'Une entrée, un salon',
    moments: ['ramadan', 'aid', 'meres'],
    family: 'mots',
    origin: 'tissus',
    shots: 4,
  },
  {
    slug: 'darna',
    name: 'Darna',
    ar: 'دارنا',
    subtitle: 'Chez nous',
    hook: 'Chez nous, avec le soleil de là-bas.',
    seo: 'Affiche Darna, « chez nous » en calligraphie arabe',
    intro: 'Darna veut dire chez nous. La grille d’une fenêtre au soleil écrit le mot sur le mur.',
    say: 'Ça y est, on a les clés.',
    scene: 'Les cartons sont encore fermés. On s’assoit par terre, et on regarde le soleil avancer sur le mur.',
    answer: 'Le premier mot à accrocher\u00a0: Darna.',
    room: 4,
    look: 'La grille d’une fenêtre écrit le mot',
    idea: 'Quand le soleil traverse une grille en fer forgé, elle se dessine sur le mur. Ici, c’est elle qui écrit\u00a0: les lettres sont des barres de fer, tenues à la grille, entre deux rangées de volutes.',
    why: 'Darna, c’est notre maison. Un mot de tous les jours, celui que l’on dit en poussant la porte, et celui qui manque quand on habite loin.',
    gift: 'Un emménagement, un premier appartement, des parents',
    place: 'Une entrée, une cuisine, un salon',
    moments: ['ramadan', 'aid'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'doua',
    name: 'Dou’a',
    ar: 'دعاء',
    subtitle: 'L’invocation',
    hook: 'L’invocation, un fil d’encre qui monte.',
    seo: 'Affiche islam Dou’a, l’invocation, calligraphie arabe',
    intro: 'Dou’a, l’invocation : demander à Allah avec ses mots à soi. De l’encre monte du mot.',
    say: 'Fais des dou’as pour moi.',
    scene: 'On le dit à sa mère avant un examen, à un ami avant une opération. Et le soir, quelqu’un tient sa promesse, tout bas.',
    answer: 'Ce que l’on demande tout bas, et qui monte\u00a0: Dou’a.',
    room: 2,
    look: 'Des fils d’encre montent du mot',
    idea: 'Le mot est posé en bas de la feuille. Des lettres partent des fils d’encre, foncés au départ, puis de plus en plus pâles à mesure qu’ils montent. Chacun suit son chemin, et en haut ils se rejoignent. Le reste de la feuille est vide.',
    why: 'Dou’a veut dire l’invocation, la demande. Dans le Coran, Allah dit qu’Il est tout proche et qu’Il répond (sourate 2, verset 186).',
    says: [{ q: 'Je réponds à l’appel de celui qui M’appelle.', from: 'Coran, sourate 2, extrait du verset 186' }],
    gift: 'Une maman qui prie pour tout le monde',
    place: 'Une chambre, le coin où vous priez',
    moments: ['ramadan', 'aid', 'meres'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'waw',
    name: 'Wâw',
    ar: 'و',
    subtitle: '«\u00a0Et\u00a0», la lettre qui unit',
    hook: 'Entre toi et moi, une lettre.',
    seo: 'Affiche cœur en calligraphie arabe, la lettre Wâw',
    intro: 'Deux wâw, la lettre qui veut dire « et », forment un cœur. Pour un couple, un mariage.',
    say: 'Avant, je disais “je”.',
    scene: 'Maintenant, il y a deux tasses sur la table, deux manteaux dans l’entrée, et des phrases qui commencent par nous.',
    answer: 'Entre vous deux, une lettre\u00a0: Wâw.',
    room: 2,
    look: 'Deux lettres face à face, un cœur',
    idea: 'La même lettre, deux fois, face à face. Chacune garde sa couleur, et une troisième naît là où elles se croisent. Le petit «\u00a0et\u00a0» rouge du verset est la même lettre\u00a0: c’est la clé du dessin.',
    why: 'En arabe, une seule lettre suffit pour dire «\u00a0et\u00a0»\u00a0: le wâw. C’est elle qui ouvre le verset écrit sous le cœur.',
    topic: 'cette lettre',
    says: [{ q: 'Et Nous vous avons créés par couples.', from: 'Coran, sourate 78, verset 8' }],
    guide: ['/alphabet-arabe', 'L’alphabet arabe, à imprimer et à colorier'],
    gift: 'Un mariage, des fiançailles, un anniversaire à deux',
    place: 'Une chambre, une entrée, un salon',
    moments: ['aid'],
    family: 'mots',
    shots: 4,
  },
  {
    slug: 'yusr',
    name: 'Yusr',
    ar: 'يسر',
    subtitle: 'La facilité',
    hook: 'La facilité, au bout du fil.',
    seo: 'Affiche Yusr, la facilité en calligraphie arabe',
    intro: 'Yusr, la facilité, comme dans « inna ma’al ‘usri yusra » : un seul fil, du nœud au mot.',
    say: 'Tout s’emmêle en ce moment.',
    scene: 'Les papiers, les rendez-vous, les appels à rappeler. On défait un nœud, un autre arrive.',
    answer: 'Suivez le fil jusqu’en bas. Il écrit\u00a0: Yusr.',
    room: 2,
    look: 'Un seul fil, du nœud jusqu’au mot',
    idea: 'Une seule ligne fait tout le dessin. En haut, elle s’emmêle. Puis elle descend, elle respire, et elle écrit le mot. Les deux points orange sont ceux de la première lettre.',
    why: 'Yusr veut dire la facilité. Le Coran dit qu’elle vient avec la difficulté, et il le dit deux fois de suite (sourate 94, versets 5 et 6).',
    says: [{ q: 'Avec la difficulté vient la facilité.', from: 'Coran, sourate 94, verset 6' }],
    gift: 'Une personne qui traverse une période compliquée',
    place: 'Un bureau, une entrée',
    moments: ['ramadan', 'aid'],
    family: 'mots',
    shots: 4,
  },

  // ── Les versets ──
  {
    slug: 'makkah',
    name: 'Makkah',
    ar: 'مكة',
    subtitle: 'Sept cercles autour de la Kaaba',
    hook: 'Sept cercles écrits, comme les sept tours.',
    seo: 'Affiche islam Makkah, la Kaaba en calligraphie arabe',
    intro: 'Une affiche de la Kaaba entièrement écrite, sans photo.',
    say: 'Makkah me manque.',
    scene: 'La valise est rangée depuis des mois. Il reste des photos floues, prises dans la foule.',
    answer: 'Au mur du salon, les sept tours, au calme.',
    room: 2,
    look: 'Sept cercles, sept tours',
    idea: 'Sept cercles d’écriture entourent la Kaaba, comme les sept tours des pèlerins. Chacun commence par « Allahu akbar », en doré, puis vient l’invocation que l’on récite à la fin du tour. La Kaaba est dessinée dans sa vraie orientation, le nord en haut.',
    why: 'Vous en revenez, ou vous en rêvez encore. L’affiche garde la Kaaba à la maison\u00a0: rien que de l’écriture, à lire de près.',
    topic: 'Makkah',
    says: [
      {
        q: 'Seigneur, accorde-nous une belle part ici-bas, et une belle part dans l’au-delà, et protège-nous du châtiment du Feu.',
        from: 'Coran, sourate 2, verset 201',
      },
    ],
    gift: 'Un retour de Hajj ou d’Omra',
    place: 'Un salon, en hauteur',
    moments: ['ramadan', 'aid'],
    family: 'versets',
    shots: 4,
  },
  {
    slug: 'ayat-al-kursi',
    name: 'Ayat al-Kursi',
    ar: 'آية الكرسي',
    subtitle: 'Le verset du Trône',
    hook: 'Le verset du Trône, en ciel étoilé.',
    seo: 'Affiche Ayat al-Kursi à encadrer, le verset du Trône',
    intro: 'Ayat al-Kursi, le verset du Trône, écrit en entier.',
    say: 'Je m’endors sur mon téléphone.',
    scene: 'Une vidéo, une autre, une dernière. Il est une heure, et le verset du soir attend toujours.',
    answer: 'Au mur, un ciel à lire d’abord\u00a0: Ayat al-Kursi.',
    room: 1,
    look: '80 étoiles, une par point',
    idea: 'Le verset est écrit en entier, et chaque lettre a été comparée au texte du Coran. L’écriture est très ancienne, le koufi ; le dessin, lui, est moderne : un ciel de nuit, une ligne par phrase, une étoile pour chaque point. Il y en a 80. Un hadith conseille de le réciter avant de dormir (Boukhari, 5010).',
    why: 'Beaucoup le connaissent par cœur et le récitent le soir. À encadrer comme un tableau, pour le relire en passant.',
    says: [{ q: 'Son Trône s’étend sur les cieux et la terre.', from: 'Coran, sourate 2, extrait du verset 255' }],
    guide: ['/ayat-al-kursi', 'Lire le verset en arabe, en phonétique et en français'],
    gift: 'Un emménagement, une naissance',
    place: 'Un salon ou une chambre, en hauteur',
    moments: ['ramadan', 'aid'],
    family: 'versets',
    shots: 4,
  },
  {
    slug: 'hasbunallah',
    name: 'Hasbunallah',
    ar: 'حسبنا الله',
    subtitle: 'Allah nous suffit',
    hook: 'Les mots d’Ibrahim au milieu du feu.',
    seo: 'Affiche Hasbunallah wa ni’mal wakil, calligraphie arabe',
    intro: 'Hasbunallah wa ni’mal wakil : Allah nous suffit, et quel excellent protecteur.',
    say: 'J’ai tout essayé.',
    scene: 'Les appels, les dossiers, les nuits à chercher une solution. La porte reste fermée.',
    answer: 'Il reste ces mots\u00a0: Hasbunallah.',
    room: 3,
    look: 'Le feu est écrit, et il s’écarte',
    idea: 'Les lignes jaunes et orange sont un verset : l’ordre donné au feu d’épargner Ibrahim. Elles s’écartent autour du cercle bleu, où sont écrits les mots qu’il a dits quand on l’a jeté dans les flammes, selon Ibn Abbas (Boukhari, 4563).',
    why: 'Beaucoup disent ces mots dans les moments durs. Au mur, on les lit avant même de les chercher.',
    says: [
      { q: 'Allah nous suffit, et quel excellent protecteur.', from: 'Coran, sourate 3, extrait du verset 173' },
      { q: 'Ô feu, sois fraîcheur et paix pour Ibrahim.', from: 'Coran, sourate 21, extrait du verset 69' },
    ],
    gift: 'Une personne qui traverse une épreuve',
    place: 'Un salon, un bureau, en hauteur',
    moments: ['ramadan', 'aid'],
    family: 'versets',
    shots: 4,
  },
  {
    slug: 'ar-rahman',
    name: 'Ar-Rahman',
    ar: 'الرحمن',
    subtitle: 'La question de la sourate 55',
    hook: 'Une question, posée trente et une fois.',
    seo: 'Affiche Ar-Rahman, sourate 55 en calligraphie arabe',
    intro: 'La question de la sourate Ar-Rahman, 31 fois sur la même affiche.',
    say: 'Je vois surtout ce qui manque.',
    scene: 'La voiture à réparer, la cuisine à refaire. Pourtant, ce soir, tout le monde est à table.',
    answer: 'Au mur, la question revient 31 fois\u00a0: Ar-Rahman.',
    room: 2,
    look: 'La même question, 31 fois',
    idea: 'Dans la sourate Ar-Rahman, cette phrase revient 31 fois. Sur l’affiche aussi : une grande en bas, puis deux, quatre, huit et seize.',
    why: 'C’est une question à laquelle on répond en regardant autour de soi\u00a0: la table, la famille, le jour qui se lève.',
    says: [{ q: 'Lequel des bienfaits de votre Seigneur nierez-vous ?', from: 'Coran, sourate 55, verset 13' }],
    guide: ['/calligraphie-arabe#koufi', 'Reconnaître le koufi et six autres styles'],
    gift: 'Un emménagement, une fin d’études',
    place: 'Un salon, un couloir, en hauteur',
    moments: ['ramadan', 'aid'],
    family: 'versets',
    shots: 4,
  },
  {
    slug: 'kun-fayakun',
    name: 'Kun fayakun',
    ar: 'كن فيكون',
    subtitle: '«\u00a0Sois\u00a0», et cela est',
    hook: '«\u00a0Sois\u00a0», et cela est\u00a0: deux mots du Coran.',
    seo: 'Affiche Kun fayakun en calligraphie arabe moderne',
    intro: 'Kun fayakun : « Sois », et cela est. Deux mots du Coran, en très grandes lettres.',
    say: 'On m’a dit que c’était impossible.',
    scene: 'Un refus, puis un autre. À la maison, on n’ose plus en parler.',
    answer: 'Au mur, deux mots remettent l’impossible à sa place\u00a0: Kun fayakun.',
    room: 2,
    look: 'Des droites, des demi-cercles et cinq ronds bleus',
    idea: 'Kun est écrit en très grand, fayakun en plus petit dessous\u00a0: l’ordre d’abord, puis ce qui arrive. Les lettres sont faites de droites et de demi-cercles, et leurs cinq points sont des ronds bleu ciel.',
    why: 'Quand Allah veut une chose, Il lui dit «\u00a0Sois\u00a0», et elle est (sourate 36, verset 82). On garde ces mots sous les yeux quand un projet paraît trop grand.',
    topic: 'ces mots',
    says: [{ q: '“Sois”, et cela est.', from: 'Coran, sourate 36, extrait du verset 82' }],
    gift: 'Un grand projet, une longue attente',
    place: 'Un salon, un bureau, en hauteur',
    moments: ['ramadan', 'aid'],
    family: 'versets',
    shots: 4,
  },
  {
    slug: 'tawfiq',
    name: 'Tawfiq',
    ar: 'وما توفيقي إلا بالله',
    subtitle: 'La réussite vient d’Allah',
    hook: 'La réussite vient d’Allah, et de Lui seul.',
    seo: 'Affiche Wa ma tawfiqi illa billah, calligraphie arabe',
    intro: 'Wa ma tawfiqi illa billah : ma réussite ne dépend que d’Allah. Un mobile, un seul fil.',
    say: 'J’ai fait tout ce que je pouvais.',
    scene: 'La copie est rendue, la vitrine est prête, et le téléphone ne sonne pas encore. Maintenant, on attend.',
    answer: 'Au mur, la fin de la phrase\u00a0: wa ma tawfiqi illa billah.',
    room: 1,
    look: 'Un mobile en équilibre, accroché à un seul fil',
    idea: 'Un rond, une barre, un bloc\u00a0: chaque forme tient parce que les autres tiennent. Regardez tout en haut. Tout est suspendu à un seul fil, et ce fil vient de plus haut que la feuille. Deux formes sont des lettres\u00a0: la barre noire est un alif, le demi-rond est un bâ, avec son point rouge dessous.',
    why: 'Ce sont les mots du prophète Chouaïb à son peuple. Il dit d’abord qu’il veut seulement améliorer les choses, autant qu’il le peut. Et juste après, ces mots (sourate 11, verset 88).',
    says: [{ q: 'Ma réussite ne dépend que d’Allah.', from: 'Coran, sourate 11, extrait du verset 88' }],
    gift: 'Un diplôme, un concours, un premier poste, un commerce qui ouvre',
    place: 'Un bureau, une entrée, en hauteur',
    moments: ['ramadan', 'aid'],
    family: 'versets',
    shots: 4,
  },

  // ── Le verger ──
  {
    slug: 'grenade',
    name: 'Grenade',
    ar: 'رمان',
    subtitle: 'Rummân en arabe',
    hook: 'Son point est une grenade ouverte.',
    seo: 'Affiche Grenade, calligraphie arabe pour la cuisine',
    intro: 'La grenade se dit rummân en arabe.',
    say: 'Tout le monde finit dans ma cuisine.',
    scene: 'Le salon est prêt, les coussins sont droits. Et les invités parlent debout, près de l’évier.',
    answer: 'Autant leur offrir un beau mur\u00a0: Rummân, la grenade.',
    room: 2,
    look: 'Le point est une grenade',
    idea: 'Rummân s’écrit avec un seul point. Ici, c’est le fruit lui-même, posé dans le creux de la lettre. Il vient d’une aquarelle botanique d’Amanda Newton, peinte il y a environ un siècle.',
    why: 'Le Coran nomme la grenade parmi les fruits des jardins du paradis. Chez vous, sa place est dans la cuisine, ou face à la table.',
    says: [{ q: 'Dans les deux, des fruits, des palmiers et des grenadiers.', from: 'Coran, sourate 55, verset 68' }],
    guide: ['/calligraphie-arabe#nastaliq', 'Reconnaître le nastaliq et six autres styles'],
    gift: 'Un emménagement, une invitation à dîner',
    place: 'Une cuisine, une salle à manger',
    moments: ['ramadan', 'aid'],
    family: 'verger',
    shots: 4,
  },
  {
    slug: 'figue',
    name: 'Figue',
    ar: 'تين',
    subtitle: 'Tîn en arabe',
    hook: 'Ses cinq points sont des figues.',
    seo: 'Affiche Figue, calligraphie arabe pour la cuisine',
    intro: 'La figue se dit tîn en arabe.',
    say: 'Mes enfants oublient leurs mots d’arabe.',
    scene: 'Appris le samedi, oubliés le lundi. Et le cahier reste dans le sac.',
    answer: 'Au goûter, un mot reste sous leurs yeux\u00a0: Tîn, la figue.',
    room: 3,
    look: 'Les cinq points sont des figues',
    idea: 'Tîn s’écrit avec cinq points : quatre figues entières et une figue ouverte. Elles viennent d’une aquarelle botanique de Mary D. Arnold, peinte en 1911.',
    why: 'La sourate 95 commence par la figue et l’olive. Le verset est court, et beaucoup d’enfants l’apprennent tôt.',
    says: [{ q: 'Par le figuier et l’olivier !', from: 'Coran, sourate 95, verset 1' }],
    gift: 'Un emménagement, une invitation à dîner',
    place: 'Une cuisine, une salle à manger',
    moments: ['ramadan', 'aid'],
    family: 'verger',
    shots: 4,
  },
  {
    slug: 'olive',
    name: 'Olive',
    ar: 'زيتون',
    subtitle: 'Zaytûn en arabe',
    hook: 'Ses six points sont des olives.',
    seo: 'Affiche Olive, calligraphie arabe pour la cuisine',
    intro: 'L’olive se dit zaytûn en arabe.',
    say: 'La cuisine de mes parents me manque.',
    scene: 'La nappe cirée, le pain chaud, et toujours une coupelle d’olives.',
    answer: 'Dans la vôtre, au mur\u00a0: Zaytûn, l’olive.',
    room: 1,
    look: 'Les six points sont des olives',
    idea: 'Zaytûn s’écrit avec six points : cinq olives entières et une olive coupée, avec leurs feuilles. Elles viennent d’aquarelles botaniques peintes en 1917 et 1918.',
    why: 'L’olive est sur presque toutes nos tables. Dans le Coran, son arbre est dit béni.',
    says: [{ q: 'Un arbre béni, l’olivier.', from: 'Coran, sourate 24, extrait du verset 35' }],
    gift: 'Un emménagement, une invitation à dîner',
    place: 'Une cuisine, une salle à manger',
    moments: ['ramadan', 'aid'],
    family: 'verger',
    shots: 4,
  },
  {
    slug: 'raisin',
    name: 'Raisin',
    ar: 'عنب',
    subtitle: 'Inab en arabe',
    hook: 'Un grain en haut, la grappe en bas.',
    seo: 'Affiche Raisin, calligraphie arabe pour la cuisine',
    intro: 'Le raisin se dit inab en arabe.',
    say: 'Le dimanche, la table est trop grande.',
    scene: 'Les enfants ont leur appartement. On met deux couverts au lieu de six.',
    answer: 'Au mur, la grappe est au complet\u00a0: Inab, le raisin.',
    room: 1,
    look: 'Un point grain, un point grappe',
    idea: 'Inab s’écrit avec deux points. Celui du haut est un grain, celui du bas est la grappe entière, qui pend sous la lettre. Elle vient d’une aquarelle botanique d’Ellen Schutt, peinte en 1911.',
    why: 'Une grappe se pose au milieu de la table et se partage. Le mot inab va dans la même pièce.',
    says: [{ q: 'Nous y avons fait pousser des grains, des vignes et des légumes.', from: 'Coran, sourate 80, versets 27 et 28' }],
    gift: 'Un emménagement, une invitation à dîner',
    place: 'Une cuisine, une salle à manger',
    moments: ['ramadan', 'aid'],
    family: 'verger',
    shots: 4,
  },

  // ── Les lots : de gauche à droite, comme sur les photos ──
  {
    slug: 'duo-hubb-rahma',
    name: 'Hubb · Rahma',
    subtitle: 'L’amour et la miséricorde',
    hook: 'Ce que l’on souhaite à deux mariés.',
    seo: 'Duo d’affiches Hubb et Rahma, cadeau de mariage',
    intro: 'Deux affiches à poser côte à côte : Hubb, l’amour, et Rahma, la miséricorde.',
    say: 'On s’endort dos à dos.',
    scene: 'Une histoire de vaisselle, et plus personne ne parle. Chacun attend que l’autre commence.',
    answer: 'S’aimer, et se pardonner\u00a0: Hubb et Rahma.',
    room: 1,
    look: 'La graine et la pluie',
    idea: 'Le point de Hubb est une graine. Les points de Rahma sont deux gouttes de pluie. L’une a besoin de l’autre, et les deux affiches se répondent, rouge et bleu.',
    why: 'Le Coran parle de l’affection et de la miséricorde mises entre les époux (sourate 30, verset 21). Voilà pourquoi ces deux mots vont ensemble dans une chambre à deux.',
    gift: 'Un mariage, un anniversaire de mariage',
    place: 'Une chambre à deux, un salon',
    moments: ['ramadan', 'aid', 'meres'],
    family: 'mots',
    of: ['hubb', 'rahma'],
    shots: 4,
  },
  {
    slug: 'duo-sabr-chukr',
    name: 'Sabr · Chukr',
    subtitle: 'La patience et la gratitude',
    hook: 'Tenir les jours durs, remercier les bons.',
    seo: 'Duo d’affiches Sabr et Chukr, patience et gratitude',
    intro: 'Deux affiches à poser côte à côte : Sabr, la patience, et Chukr, la gratitude.',
    say: 'Il y a des jours avec, et des jours sans.',
    scene: 'Lundi, tout va de travers. Jeudi, une bonne nouvelle, et l’on pense déjà à autre chose.',
    answer: 'Un mot pour chacun\u00a0: Sabr et Chukr.',
    room: 4,
    look: 'Deux mots qui vont ensemble',
    idea: 'Un hadith dit que tout est un bien pour le croyant : dans la joie, il remercie ; dans l’épreuve, il patiente (Mouslim, 2999). Une goutte qui tombe, trois points qui fleurissent.',
    why: 'Sabr, c’est la patience. Chukr, c’est la gratitude. Le même mur va pour les deux sortes de journées.',
    gift: 'Des parents, une personne qui sort d’une épreuve',
    place: 'Une entrée, un bureau',
    moments: ['ramadan', 'aid', 'meres'],
    family: 'mots',
    of: ['sabr', 'chukr'],
    shots: 4,
  },
  {
    slug: 'trio-nour-rahma-sabr',
    name: 'Nour · Rahma · Sabr',
    subtitle: 'La lumière, la miséricorde, la patience',
    hook: 'Trois mots, trois couleurs, un seul mur.',
    seo: 'Lot de 3 affiches islam : Nour, Rahma et Sabr',
    intro: 'Trois affiches à poser côte à côte : Nour, Rahma et Sabr.',
    say: 'Au-dessus du canapé, il n’y a rien.',
    scene: 'Deux trous de l’ancien locataire, la trace d’un cadre. On a fini par ne plus les voir.',
    answer: 'Trois mots, et le mur est à vous\u00a0: Nour, Rahma, Sabr.',
    room: 1,
    look: 'Un soleil, une pluie, une goutte',
    idea: 'Le point de Nour est un soleil, ceux de Rahma sont les dernières gouttes d’une pluie, celui de Sabr tombe dans l’eau. Ambre, bleu et vert profond : les trois ont été dessinées ensemble.',
    why: 'Un mot pour le matin, un mot pour pardonner, un mot pour tenir. On les connaît déjà\u00a0; au mur, on les relit chaque jour.',
    gift: 'Un emménagement, des parents',
    place: 'Au-dessus d’un canapé, dans une entrée',
    moments: ['ramadan', 'aid'],
    family: 'mots',
    of: ['nour', 'rahma', 'sabr'],
    shots: 4,
  },
  {
    slug: 'trio-chukr-hubb-tawakkul',
    name: 'Chukr · Hubb · Tawakkul',
    subtitle: 'La gratitude, l’amour, la confiance',
    hook: 'Rose, rouge et bleu ciel, côte à côte.',
    seo: 'Lot de 3 affiches islam : Chukr, Hubb et Tawakkul',
    intro: 'Trois affiches à poser côte à côte : Chukr, Hubb et Tawakkul.',
    say: 'Je le pense, et je ne le dis pas.',
    scene: 'Merci. Je t’aime. Lance-toi. On l’a sur le bout de la langue, et on demande s’il reste du café.',
    answer: 'Au mur, les trois sont dits\u00a0: Chukr, Hubb, Tawakkul.',
    room: 4,
    look: 'Des fleurs, une graine, un envol',
    idea: 'Les points de Chukr sont trois fleurs, celui de Hubb est une graine, ceux de Tawakkul s’envolent. Trois couleurs franches, pour une pièce qui en manque.',
    why: 'Chukr pour ce que l’on a reçu, Hubb pour ceux que l’on aime, Tawakkul pour ce qui vient.',
    gift: 'Un mariage, un premier appartement',
    place: 'Au-dessus d’un lit, dans un salon clair',
    moments: ['ramadan', 'aid', 'meres'],
    family: 'mots',
    of: ['chukr', 'hubb', 'tawakkul'],
    shots: 4,
  },
  {
    slug: 'duo-kursi-hasbunallah',
    name: 'Ayat al-Kursi · Hasbunallah',
    subtitle: 'Le verset du Trône et les mots d’Ibrahim',
    hook: 'Le ciel de nuit, et le cercle frais.',
    seo: 'Duo d’affiches islam, Ayat al-Kursi et Hasbunallah',
    intro: 'Deux affiches à poser côte à côte : Ayat al-Kursi et Hasbunallah.',
    say: 'La nuit, tout me paraît plus lourd.',
    scene: 'Trois heures du matin. Une facture, des résultats à attendre, et tout grossit dans le noir.',
    answer: 'Deux textes que l’on sait par cœur\u00a0: Ayat al-Kursi et Hasbunallah.',
    room: 4,
    look: 'La nuit d’un côté, le feu de l’autre',
    idea: 'Les 80 points du verset du Trône sont des étoiles. Autour de Hasbunallah, le feu est écrit avec un verset, et il s’écarte. Deux textes que beaucoup connaissent par cœur.',
    why: 'L’un se récite le soir, l’autre dans les moments durs. Côte à côte, ils suffisent à un mur de salon.',
    guide: ['/ayat-al-kursi', 'Lire Ayat al-Kursi en arabe, en phonétique et en français'],
    gift: 'Un emménagement, une personne qui traverse une épreuve',
    place: 'Un salon, en hauteur',
    moments: ['ramadan', 'aid'],
    family: 'versets',
    of: ['ayat-al-kursi', 'hasbunallah'],
    shots: 4,
  },
  {
    slug: 'trio-versets',
    name: 'Les trois versets',
    subtitle: 'Ayat al-Kursi, Hasbunallah, Ar-Rahman',
    hook: 'La nuit, le feu et les bienfaits.',
    seo: 'Trio d’affiches Ayat al-Kursi, Hasbunallah, Ar-Rahman',
    intro: 'Trois affiches à poser côte à côte : Ayat al-Kursi, Hasbunallah et Ar-Rahman.',
    say: 'Je voudrais lire le Coran plus souvent.',
    scene: 'Il est rangé bien haut, bien propre. On se promet une page ce soir, et la semaine passe.',
    answer: 'Au mur, trois passages à relire chaque jour.',
    room: 3,
    look: 'Chaque verset a son dessin',
    idea: '80 étoiles pour le verset du Trône, un cercle frais au milieu du feu pour Hasbunallah, la même question 31 fois pour Ar-Rahman. Bleu nuit, rouge, vert : chaque verset a sa couleur.',
    why: 'Le verset du Trône, les mots d’Ibrahim, la question d’Ar-Rahman\u00a0: trois textes que l’on connaît déjà, et un dessin pour chacun.',
    guide: ['/ayat-al-kursi', 'Lire Ayat al-Kursi en arabe, en phonétique et en français'],
    gift: 'Un emménagement, un retour d’Omra',
    place: 'Un grand mur de salon, en hauteur',
    moments: ['ramadan', 'aid'],
    family: 'versets',
    of: ['ayat-al-kursi', 'hasbunallah', 'ar-rahman'],
    shots: 5,
  },
  {
    slug: 'duo-figue-olive',
    name: 'Figue · Olive',
    subtitle: 'Les deux fruits du même verset',
    hook: 'Le figuier et l’olivier, côte à côte.',
    seo: 'Duo d’affiches Figue et Olive pour la cuisine',
    intro: 'Deux affiches à poser côte à côte : la figue et l’olive.',
    say: 'Je ne sais jamais quoi offrir.',
    scene: 'Une pendaison de crémaillère samedi. Une bougie, une plante\u00a0? Ils en ont déjà.',
    answer: 'Deux fruits pour leur cuisine\u00a0: la figue et l’olive.',
    room: 1,
    look: 'Deux fruits, un seul verset',
    idea: 'La sourate 95 commence par ces deux fruits. Les points de leurs noms sont des figues et des olives, d’après des aquarelles botaniques de 1911, 1917 et 1918.',
    why: 'Deux fruits que l’on pose sur la même table, et que le même verset nomme ensemble.',
    says: [{ q: 'Par le figuier et l’olivier !', from: 'Coran, sourate 95, verset 1' }],
    gift: 'Un emménagement, une invitation à dîner',
    place: 'Une cuisine, une salle à manger',
    moments: ['ramadan', 'aid'],
    family: 'verger',
    of: ['figue', 'olive'],
    shots: 4,
  },
  {
    slug: 'lot-verger',
    name: 'Le verger',
    subtitle: 'Grenade, figue, olive, raisin',
    hook: 'Quatre fruits nommés dans le Coran.',
    seo: 'Lot de 4 affiches de cuisine, les fruits du Coran',
    intro: 'Quatre affiches pour une cuisine ou une salle à manger : grenade, figue, olive et raisin.',
    say: 'Ma cuisine est un peu triste.',
    scene: 'Des placards blancs, un mur blanc, et le calendrier de l’an dernier.',
    answer: 'Quatre fruits, quatre couleurs\u00a0: le verger.',
    room: 1,
    look: 'Les points sont des fruits',
    idea: 'Quatre fruits nommés dans le Coran, avec leur verset sur chaque affiche. Les points des lettres sont les fruits eux-mêmes, d’après des aquarelles botaniques d’il y a environ un siècle. En carré ou en ligne, les quatre vont ensemble.',
    why: 'Quatre fruits que l’on a vraiment à la maison, et quatre mots d’arabe à apprendre aux enfants\u00a0: rummân, tîn, zaytûn, inab.',
    gift: 'Un emménagement, une pendaison de crémaillère',
    place: 'Une cuisine, une salle à manger',
    moments: ['ramadan', 'aid'],
    family: 'verger',
    of: ['grenade', 'figue', 'olive', 'raisin'],
    shots: 4,
  },
]

/**
 * La deuxième case d'une fiche (« Deux », ou « Avec… » pour un lot) quand aucun lot ne la donne : deux
 * articles qui vont ensemble, donc la remise dès 2 articles. Une affiche sans photos n'est jamais proposée.
 */
interface GoesWith {
  slug: string
  line: string
  /** Lot : le nom de la case et la question au-dessus de la grande photo. À défaut : « Avec Makkah », « Avec ou sans Makkah ? » */
  label?: string
  ask?: string
}
const FOUR = { label: 'Quatre mots', ask: 'Deux mots, ou quatre\u00a0?' }
const SIX = { label: 'Six mots', ask: 'Trois mots, ou six\u00a0?', line: 'Les six mots, en deux rangées de trois.' }
export const GOES_WITH: Record<string, GoesWith> = {
  nour: { slug: 'rahma', line: 'La lumière et la miséricorde, jaune et bleu.' },
  tawakkul: { slug: 'hubb', line: 'L’amour et la confiance, pour se lancer à deux.' },
  makkah: { slug: 'ayat-al-kursi', line: 'La Kaaba au salon, le verset du Trône dans la chambre.' },
  'ar-rahman': { slug: 'ayat-al-kursi', line: 'Le vert et le bleu nuit, sur le même mur.' },
  alhamdulillah: { slug: 'doua', line: 'Demander tout bas, et remercier.' },
  doua: { slug: 'alhamdulillah', line: 'Demander tout bas, et remercier.' },
  'alhamdulillah-nuit': { slug: 'ayat-al-kursi', line: 'Deux bleus de nuit, sur le même mur.' },
  ramadan: { slug: 'nour', line: 'Trente lunes, et un soleil qui se lève.' },
  'ahlan-wa-sahlan': { slug: 'darna', line: 'Bienvenue, et chez nous : les mots d’une entrée.' },
  darna: { slug: 'ahlan-wa-sahlan', line: 'Chez nous, et bienvenue : les mots d’une entrée.' },
  waw: { slug: 'hubb', line: 'La lettre qui unit, et l’amour : pour une chambre à deux.' },
  yusr: { slug: 'tawfiq', line: 'La facilité et la réussite, deux dessins tout en fils.' },
  tawfiq: { slug: 'yusr', line: 'La réussite et la facilité, deux dessins tout en fils.' },
  'kun-fayakun': { slug: 'darna', line: 'Un projet que l’on croyait impossible, et la maison au bout.' },
  grenade: { slug: 'raisin', line: 'Deux fruits pour la même cuisine.' },
  raisin: { slug: 'grenade', line: 'Deux fruits pour la même cuisine.' },
  'duo-sabr-chukr': { slug: 'duo-hubb-rahma', line: 'La patience, la gratitude, l’amour, la miséricorde.', ...FOUR },
  'duo-hubb-rahma': { slug: 'duo-sabr-chukr', line: 'L’amour, la miséricorde, la patience, la gratitude.', ...FOUR },
  'trio-nour-rahma-sabr': { slug: 'trio-chukr-hubb-tawakkul', ...SIX },
  'trio-chukr-hubb-tawakkul': { slug: 'trio-nour-rahma-sabr', ...SIX },
  'trio-versets': { slug: 'makkah', line: 'Quatre affiches, pour un grand mur de salon.' },
  'lot-verger': { slug: 'chukr', line: 'Le verger dans la cuisine, la gratitude dans l’entrée.' },
}

const idOf = (slug: string) => `affiche-${slug}`

const toProduct = (s: Sheet): Product => {
  const n = (s.of?.length ?? 1) as 1 | 2 | 3 | 4
  const images = Array.from({ length: s.shots }, (_, i) => `/images/affiches/${s.slug}-${i + 1}.webp`)
  return {
    id: idOf(s.slug),
    slug: s.slug,
    nameFr: n === 1 ? `Affiche ${s.name}` : `${n === 2 ? 'Duo d’affiches' : `Lot de ${n} affiches`}\u00a0: ${s.name}`,
    name: s.name,
    subtitle: s.subtitle,
    nameAr: s.ar ?? '',
    transliteration: s.name,
    meaning: s.subtitle,
    description: `${s.intro} ${s.idea}`,
    calligraphyDescription: '',
    hook: s.hook,
    say: s.say,
    scene: s.scene,
    answer: s.answer,
    sceneImg: images[s.room - 1],
    gift: s.gift,
    place: s.place,
    moments: s.moments,
    seoTitle: s.seo,
    tags: [],
    cover: images[0] ?? '',
    images,
    featured: false,
    // Pas encore de photos : jamais montrée, et le paiement la refuse
    ...(!s.shots && { outOfStock: true }),
    ...(s.of && { isBundle: true, bundleSize: n as 2 | 3 | 4, contains: s.of.map(idOf) }),
    prices: PRICES[n],
    poster: {
      family: s.family,
      origin: s.origin ?? (s.family === 'verger' ? 'fruits' : undefined),
      look: s.look,
      idea: s.idea,
      why: s.why,
      topic: s.topic,
      says: s.says,
      guide: s.guide,
    },
  }
}

/** Toutes les affiches, même celles qui attendent leurs photos (un panier ou une commande peut les nommer). */
export const affiches: Product[] = SHEETS.map(toProduct)

/** Les affiches que l'on montre et que l'on peut acheter : celles qui ont leurs photos */
export const shownAffiches = (): Product[] => affiches.filter((p) => !p.outOfStock)

export const getAffiche = (slug: string) => shownAffiches().find((p) => p.slug === slug)

/** « dès 17,99 € » : le prix de la plus petite taille */
export const startPrice = (p: Product) => Math.min(...Object.values(p.prices).map((x) => x.single))
export const lowestAffiche = () => Math.min(...shownAffiches().map(startPrice))

/**
 * L'ordre de la page : les couleurs et les formats alternent, deux par rang sur téléphone et quatre sur
 * ordinateur. Une affiche qui n'est pas dans la liste vient à la fin.
 */
const ORDER = [
  'alhamdulillah', 'nour', 'trio-nour-rahma-sabr', 'ramadan',
  'ahlan-wa-sahlan', 'ayat-al-kursi', 'lot-verger', 'kun-fayakun',
  'hubb', 'doua', 'waw', 'makkah',
  'darna', 'sabr', 'duo-hubb-rahma', 'tawfiq',
  'chukr', 'yusr', 'trio-versets', 'alhamdulillah-nuit',
  'rahma', 'grenade', 'duo-sabr-chukr', 'tawakkul',
  'hasbunallah', 'trio-chukr-hubb-tawakkul', 'ar-rahman', 'duo-kursi-hasbunallah',
  'duo-figue-olive', 'figue', 'olive', 'raisin',
]
export const selection = (): Product[] => {
  const at = (p: Product) => (ORDER.includes(p.slug) ? ORDER.indexOf(p.slug) : ORDER.length)
  return shownAffiches().sort((a, b) => at(a) - at(b))
}

/** Les familles : un onglet chacune, avec sa phrase */
export const AFFICHE_FAMILIES: { id: PosterInfo['family']; title: string; sub: string }[] = [
  { id: 'mots', title: 'Les mots', sub: 'Un mot, une idée, un dessin.' },
  { id: 'versets', title: 'Les versets', sub: 'Le texte du Coran, un dessin par verset.' },
  { id: 'verger', title: 'Le verger', sub: 'Des fruits nommés dans le Coran, pour la cuisine.' },
]

/** Pièce par pièce, d'après « Sa place » de chaque fiche : toutes les affiches seules y sont, une fois chacune */
export const ROOMS: [string, string[]][] = [
  ['Entrée', ['darna', 'ahlan-wa-sahlan', 'sabr', 'chukr']],
  ['Salon', ['alhamdulillah', 'ayat-al-kursi', 'makkah', 'ar-rahman', 'rahma']],
  ['Cuisine', ['grenade', 'figue', 'olive', 'raisin']],
  ['Chambre', ['doua', 'waw', 'hubb', 'alhamdulillah-nuit']],
  ['Enfants', ['nour', 'ramadan']],
  ['Bureau', ['yusr', 'tawfiq', 'kun-fayakun', 'tawakkul', 'hasbunallah']],
]

/** Les lots qui contiennent cette affiche, le plus petit d'abord */
export const lotsWith = (p: Product): Product[] =>
  shownAffiches()
    .filter((x) => x.contains?.includes(p.id))
    .sort((a, b) => (a.bundleSize ?? 0) - (b.bundleSize ?? 0))

/** Les affiches d'un lot, de gauche à droite */
export const postersOf = (lot: Product): Product[] =>
  (lot.contains ?? []).map((id) => affiches.find((p) => p.id === id)).filter((p): p is Product => Boolean(p))

/**
 * Le prix de ces affiches achetées à l'unité, dans cette taille : c'est lui que l'on barre à côté du prix
 * d'un lot ou de deux affiches. Une affiche seule n'a jamais de prix barré : elle n'a pas été vendue avant.
 */
export const unitsPrice = (list: Product[], format: Format): number =>
  Math.round(list.flatMap((p) => (p.contains ? postersOf(p) : [p])).reduce((t, p) => t + p.prices[format]!.single, 0) * 100) / 100
