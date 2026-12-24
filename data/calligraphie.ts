/**
 * /calligraphie-arabe : le même mot dans sept styles, pour apprendre à les reconnaître.
 * Les dessins viennent de calligraphie/styles (feuilles.py site <dossier public>), les pièces de musée sont du domaine public.
 * Chaque fait vient d'une source lue : agents/rapports/recherche-calligraphie.md.
 */
export const CALLI = '/calligraphie-arabe'
const IMG = '/images/calligraphie-arabe/calligraphie-arabe'

export interface Museum {
  src: string
  width: number
  height: number
  alt: string
  /** Ce que c'est, puis la date */
  what: string
  museum: string
  url: string
}

export interface Style {
  id: string
  name: string
  /** « Le koufi », « Le ruq'a » */
  the: string
  tag: string
  /** Comment le reconnaître, puis où on le voit */
  see: string
  use: string
  /** Le deuxième mot : arabe, translittération, sens, fichier */
  word: { ar: string; name: string; fr: string; file: string }
  museum?: Museum
  /** Nos affiches qui utilisent vraiment cette écriture */
  ours?: { text: string; links: [string, string][] }
}

export const sabr = (s: Style) => `${IMG}-${s.id}-sabr`
export const second = (s: Style) => `${IMG}-${s.word.file}`
export const WIDE = `${IMG}-koufi-large`

export const STYLES: Style[] = [
  {
    id: 'koufi',
    name: 'Koufi',
    the: 'Le koufi',
    tag: 'Droit et large',
    see: 'Des angles nets et des traits droits. Les lettres s’étirent le long de la ligne. Le mot Salam est dans une version géométrique, plus récente.',
    use: 'Dans les Corans copiés entre le 8e et le 11e siècle, puis sur les bâtiments et dans les titres. Son nom vient de la ville de Koufa, en Irak.',
    word: { ar: 'سلام', name: 'Salam', fr: 'la paix', file: 'paix-salam-koufi' },
    museum: {
      src: '/images/calligraphie-arabe/koufi-coran-bleu',
      width: 1200,
      height: 866,
      alt: 'Une page du Coran bleu : quinze lignes d’écriture koufi en or sur un parchemin bleu nuit',
      what: 'Page du « Coran bleu », 9e ou 10e siècle',
      museum: 'Metropolitan Museum, New York',
      url: 'https://www.metmuseum.org/art/collection/search/454662',
    },
    ours: { text: 'Nos affiches en koufi :', links: [['/affiches/ayat-al-kursi', 'Ayat al-Kursi'], ['/affiches/ar-rahman', 'Ar-Rahman']] },
  },
  {
    id: 'naskh',
    name: 'Naskh',
    the: 'Le naskh',
    tag: 'Rond et régulier',
    see: 'Des lettres plutôt petites, régulières, faciles à lire.',
    use: 'Dans les livres, les journaux et les Corans imprimés d’aujourd’hui. Son nom vient d’un verbe arabe qui veut dire « copier ».',
    word: { ar: 'رحمة', name: 'Rahma', fr: 'la miséricorde', file: 'misericorde-rahma-naskh' },
    museum: {
      src: '/images/calligraphie-arabe/naskh-fatiha',
      width: 779,
      height: 1019,
      alt: 'La sourate Al-Fatiha en écriture naskh, à l’encre noire sur fond d’or',
      what: 'La Fatiha dans un Coran d’Hérat, 16e siècle',
      museum: 'Cleveland Museum of Art',
      url: 'https://clevelandart.org/art/1924.746',
    },
  },
  {
    id: 'thuluth',
    name: 'Thuluth',
    the: 'Le thuluth',
    tag: 'Ample, avec de hautes lettres',
    see: 'De grandes lettres souples, tout en courbes. Leurs fins s’affinent et descendent sous la ligne.',
    use: 'Dans les titres et sur les bâtiments, rarement pour un texte entier. Sur la page du musée, la grande ligne du haut est en thuluth, les petites lignes sont en naskh.',
    word: { ar: 'أمل', name: 'Amal', fr: 'l’espoir', file: 'espoir-amal-thuluth' },
    museum: {
      src: '/images/calligraphie-arabe/thuluth-basmala',
      width: 1150,
      height: 767,
      alt: 'Une page d’album ottomane : la basmala en grand thuluth noir, puis quatre lignes en petit naskh',
      what: 'Page d’album, Turquie, 16e au 18e siècle',
      museum: 'Walters Art Museum, Baltimore',
      url: 'https://art.thewalters.org/object/W.672.2B/',
    },
  },
  {
    id: 'diwani',
    name: 'Diwani',
    the: 'Le diwani',
    tag: 'Penché, tout en courbes',
    see: 'Des lettres très courbes et serrées, presque sans espace entre les mots. Les lignes remontent vers la gauche.',
    use: 'Il servait aux documents officiels de la cour ottomane. Difficile à lire, il était aussi difficile à imiter.',
    word: { ar: 'حب', name: 'Hubb', fr: 'l’amour', file: 'amour-hubb-diwani' },
    museum: {
      src: '/images/calligraphie-arabe/diwani-1664',
      width: 1200,
      height: 737,
      alt: 'Une page de calligraphie ottomane : des lignes blanches qui remontent vers la gauche, sur un papier brun',
      what: 'Page de calligraphie, Turquie, 1664-1665',
      museum: 'Metropolitan Museum, New York',
      url: 'https://www.metmuseum.org/art/collection/search/453274',
    },
  },
  {
    id: 'ruqaa',
    name: 'Ruq’a',
    the: 'La ruq’a',
    tag: 'Court et rapide',
    see: 'Des traits courts, des lettres plus droites que rondes. Trois points deviennent un petit chapeau : regardez Chukr.',
    use: 'Dans l’écriture à la main de tous les jours, pour une lettre ou une liste. Elle vient de l’Empire ottoman.',
    word: { ar: 'شكر', name: 'Chukr', fr: 'la gratitude', file: 'gratitude-chukr-ruqaa' },
  },
  {
    id: 'nastaliq',
    name: 'Nastaliq',
    the: 'Le nastaliq',
    tag: 'En pente',
    see: 'Chaque mot descend de droite à gauche. Les lettres hautes sont courtes, les traits couchés sont longs.',
    use: 'Dans la poésie persane depuis le 14e siècle. L’ourdou s’écrit encore ainsi.',
    word: { ar: 'سكينة', name: 'Sakîna', fr: 'la sérénité', file: 'serenite-sakina-nastaliq' },
    museum: {
      src: '/images/calligraphie-arabe/nastaliq-marbre',
      width: 900,
      height: 1480,
      alt: 'Des vers persans en grand nastaliq noir, en diagonale sur un papier marbré',
      what: 'Vers persans sur papier marbré, Inde, 17e siècle',
      museum: 'Metropolitan Museum, New York',
      url: 'https://www.metmuseum.org/art/collection/search/453983',
    },
    ours: { text: 'Nos affiches en nastaliq :', links: [['/affiches/grenade', 'Grenade'], ['/affiches/lot-verger', 'les quatre fruits du Verger']] },
  },
  {
    id: 'maghribi',
    name: 'Maghribi',
    the: 'Le maghribi',
    tag: 'De grandes courbes sous la ligne',
    see: 'De grandes courbes qui plongent sous la ligne. Les fins de mots font presque un demi-cercle.',
    use: 'Dans les Corans et les livres du Maghreb et d’al-Andalus, à partir du 10e siècle. La page du musée vient de la sourate An-Nour, « La Lumière ».',
    word: { ar: 'نور', name: 'Nour', fr: 'la lumière', file: 'lumiere-nour-maghribi' },
    museum: {
      src: '/images/calligraphie-arabe/maghribi-coran',
      width: 1100,
      height: 1042,
      alt: 'Une page de Coran en écriture maghribi : sept grandes lignes brunes, voyelles rouges et signes bleus',
      what: 'Page de Coran, sud de l’Espagne, 13e ou 14e siècle',
      museum: 'Cleveland Museum of Art',
      url: 'https://clevelandart.org/art/1933.440.a',
    },
    ours: { text: 'Nos affiches en maghribi :', links: [['/affiches/ahlan-wa-sahlan', 'Ahlan wa sahlan'], ['/affiches/ramadan', 'Ramadan']] },
  },
]

/** Les huit mots de la feuille à imprimer : arabe, translittération, sens, et où le trouver chez nous */
export const WORDS: { ar: string; name: string; fr: string; links: [string, string][] }[] = [
  { ar: 'صبر', name: 'Sabr', fr: 'la patience, l’endurance', links: [['/affiches/sabr', 'l’affiche'], ['/boutique/sabr-patience', 'le tableau']] },
  { ar: 'حب', name: 'Hubb', fr: 'l’amour', links: [['/affiches/hubb', 'l’affiche'], ['/boutique/hubb-amour', 'le tableau']] },
  { ar: 'سلام', name: 'Salam', fr: 'la paix', links: [['/boutique/salam-paix', 'le tableau']] },
  { ar: 'نور', name: 'Nour', fr: 'la lumière', links: [['/affiches/nour', 'l’affiche']] },
  { ar: 'رحمة', name: 'Rahma', fr: 'la miséricorde', links: [['/affiches/rahma', 'l’affiche']] },
  { ar: 'شكر', name: 'Chukr', fr: 'la gratitude', links: [['/affiches/chukr', 'l’affiche']] },
  { ar: 'أمل', name: 'Amal', fr: 'l’espoir', links: [] },
  { ar: 'سكينة', name: 'Sakîna', fr: 'la sérénité', links: [] },
]
