/**
 * /alphabet-arabe : les 28 lettres, leur son, leurs formes et un mot chacune.
 * Écrit par calligraphie/alphabet-arabe/pour_le_site.py : corriger lettres.json là-bas, puis relancer.
 * Les sources de chaque mot : agents/rapports/recherche-alphabet.md.
 */
export const ALPHABET = '/alphabet-arabe'

export interface Letter {
  ar: string
  name: string
  /** Quelques mots, pour le tableau */
  short: string
  sound: string
  /** S'attache à la lettre suivante */
  joins: boolean
  word: { ar: string; name: string; fr: string }
  /** Un son que le français n'a pas */
  hard?: true
  link?: [string, string]
}

const T = '\u0640'

/** Seule, au début, au milieu, à la fin */
export const forms = (l: Letter): (string | null)[] => (l.joins ? [l.ar, l.ar + T, T + l.ar + T, T + l.ar] : [l.ar, null, null, T + l.ar])

export const LETTERS: Letter[] = [
  { ar: 'ا', name: 'alif', short: 'un « a » qui dure', sound: 'Allonge le « a » ; en début de mot, porte la hamza, un petit coup de voix.', joins: false, word: { ar: 'أهلا', name: 'ahlan', fr: 'bienvenue' }, link: ['/affiches/ahlan-wa-sahlan', 'l’affiche'] },
  { ar: 'ب', name: 'bâ’', short: 'comme dans bateau', sound: 'Comme le b de « bateau ».', joins: true, word: { ar: 'باب', name: 'bâb', fr: 'la porte' } },
  { ar: 'ت', name: 'tâ’', short: 'comme dans table', sound: 'Comme le t de « table ».', joins: true, word: { ar: 'تين', name: 'tîn', fr: 'la figue' }, link: ['/affiches/figue', 'l’affiche'] },
  { ar: 'ث', name: 'thâ’', short: 'th de « think »', sound: 'Le « th » anglais de « think » : la langue entre les dents, on souffle sans la voix.', joins: true, word: { ar: 'ثمر', name: 'thamar', fr: 'les fruits' }, hard: true },
  { ar: 'ج', name: 'jîm', short: '« dj » ou « j »', sound: '« dj » comme Djibouti ou « j » comme jeu, selon les pays ; au Caire, « g » comme gare.', joins: true, word: { ar: 'جبل', name: 'jabal', fr: 'la montagne' } },
  { ar: 'ح', name: 'ḥâ’', short: 'souffle de gorge', sound: 'Un h soufflé du fond de la gorge, comme pour faire de la buée, en plus serré.', joins: true, word: { ar: 'حب', name: 'houbb', fr: 'l’amour' }, hard: true, link: ['/affiches/hubb', 'l’affiche'] },
  { ar: 'خ', name: 'khâ’', short: 'la jota espagnole', sound: 'Un raclement au fond de la bouche, sans la voix : la jota espagnole.', joins: true, word: { ar: 'خبز', name: 'khoubz', fr: 'le pain' }, hard: true },
  { ar: 'د', name: 'dâl', short: 'comme dans dune', sound: 'Comme le d de « dune ».', joins: false, word: { ar: 'دار', name: 'dâr', fr: 'la maison' }, link: ['/affiches/darna', 'l’affiche Darna'] },
  { ar: 'ذ', name: 'dhâl', short: 'th de « this »', sound: 'Le « th » anglais de « this » : la langue entre les dents, cette fois avec la voix.', joins: false, word: { ar: 'ذهب', name: 'dhahab', fr: 'l’or' }, hard: true },
  { ar: 'ر', name: 'râ’', short: 'un r roulé', sound: 'Un r roulé du bout de la langue, comme en espagnol ou en italien.', joins: false, word: { ar: 'رحمة', name: 'rahma', fr: 'la miséricorde' }, link: ['/affiches/rahma', 'l’affiche'] },
  { ar: 'ز', name: 'zây', short: 'comme dans zéro', sound: 'Comme le z de « zéro ».', joins: false, word: { ar: 'زيتون', name: 'zaytoûn', fr: 'les olives' }, link: ['/affiches/olive', 'l’affiche'] },
  { ar: 'س', name: 'sîn', short: 'comme dans soleil', sound: 'Comme le s de « soleil », jamais comme un z.', joins: true, word: { ar: 'سلام', name: 'salâm', fr: 'la paix' }, link: ['/boutique/salam-paix', 'le tableau'] },
  { ar: 'ش', name: 'chîn', short: 'comme dans chat', sound: 'Comme le ch de « chat ».', joins: true, word: { ar: 'شكر', name: 'choukr', fr: 'la gratitude' }, link: ['/affiches/chukr', 'l’affiche'] },
  { ar: 'ص', name: 'ṣâd', short: 'un s appuyé', sound: 'Un s appuyé : l’arrière de la langue recule et le son devient plus grave.', joins: true, word: { ar: 'صبر', name: 'sabr', fr: 'la patience' }, hard: true, link: ['/affiches/sabr', 'l’affiche'] },
  { ar: 'ض', name: 'ḍâd', short: 'un d appuyé', sound: 'Un d appuyé : l’arrière de la langue recule et le son devient plus grave.', joins: true, word: { ar: 'ضيف', name: 'dayf', fr: 'l’invité' }, hard: true },
  { ar: 'ط', name: 'ṭâ’', short: 'un t appuyé', sound: 'Un t appuyé : l’arrière de la langue recule et le son devient plus grave.', joins: true, word: { ar: 'طريق', name: 'tarîq', fr: 'le chemin' }, hard: true },
  { ar: 'ظ', name: 'ẓâ’', short: '« this » appuyé', sound: 'Le « th » de « this », mais appuyé ; selon les pays, on entend aussi un z appuyé.', joins: true, word: { ar: 'ظل', name: 'zill', fr: 'l’ombre' }, hard: true },
  { ar: 'ع', name: '‘ayn', short: 'gorge serrée', sound: 'La gorge se serre comme pour ḥâ’, mais avec la voix ; rien de pareil en français.', joins: true, word: { ar: 'عنب', name: '‘inab', fr: 'le raisin' }, hard: true, link: ['/affiches/raisin', 'l’affiche'] },
  { ar: 'غ', name: 'ghayn', short: 'comme dans rue', sound: 'Comme le r français de « rue ».', joins: true, word: { ar: 'غيم', name: 'ghaym', fr: 'les nuages' } },
  { ar: 'ف', name: 'fâ’', short: 'comme dans fête', sound: 'Comme le f de « fête ».', joins: true, word: { ar: 'فجر', name: 'fajr', fr: 'l’aube' } },
  { ar: 'ق', name: 'qâf', short: 'un k tout au fond', sound: 'Un k prononcé tout au fond de la bouche, près de la luette.', joins: true, word: { ar: 'قمر', name: 'qamar', fr: 'la lune' }, hard: true },
  { ar: 'ك', name: 'kâf', short: 'comme dans kilo', sound: 'Comme le k de « kilo ».', joins: true, word: { ar: 'كتاب', name: 'kitâb', fr: 'le livre' } },
  { ar: 'ل', name: 'lâm', short: 'comme dans lune', sound: 'Comme le l de « lune ».', joins: true, word: { ar: 'ليل', name: 'layl', fr: 'la nuit' } },
  { ar: 'م', name: 'mîm', short: 'comme dans maison', sound: 'Comme le m de « maison ».', joins: true, word: { ar: 'مكة', name: 'makka', fr: 'La Mecque' }, link: ['/affiches/makkah', 'l’affiche'] },
  { ar: 'ن', name: 'noûn', short: 'comme dans nuit', sound: 'Comme le n de « nuit ».', joins: true, word: { ar: 'نور', name: 'noûr', fr: 'la lumière' }, link: ['/affiches/nour', 'l’affiche'] },
  { ar: 'ه', name: 'hâ’', short: 'h de « hello »', sound: 'Un h léger, un simple souffle, comme dans « hello » en anglais.', joins: true, word: { ar: 'هلال', name: 'hilâl', fr: 'le croissant de lune' }, link: ['/affiches/ramadan', 'l’affiche Ramadan'] },
  { ar: 'و', name: 'wâw', short: '« w » et « ou »', sound: 'Comme le w de « kiwi », ou un « ou » qui dure.', joins: false, word: { ar: 'وردة', name: 'warda', fr: 'la rose' }, link: ['/affiches/waw', 'l’affiche Waw'] },
  { ar: 'ي', name: 'yâ’', short: '« y » et « i »', sound: 'Comme le y de « yaourt », ou un « i » qui dure.', joins: true, word: { ar: 'يسر', name: 'yousr', fr: 'la facilité' }, link: ['/affiches/yusr', 'l’affiche'] },
]
