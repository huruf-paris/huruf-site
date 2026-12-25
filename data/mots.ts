/**
 * Les mots que les gens tapent pour trouver un produit. Seulement du texte ici : « Détails de l'article »
 * (components/fiche/Details.tsx) montre les autres écritures et les couleurs, lib/feed.ts envoie le tout.
 */

/**
 * Un même mot arabe s'écrit de plusieurs façons en français, et chacun tape la sienne dans Google. La clé est le nom
 * de la fiche. Seulement d'autres écritures du même mot, jamais un mot voisin.
 */
export const SPELLINGS: Record<string, string> = {
  Sabr: 'as-sabr',
  Chukr: 'shukr, choukr, shoukr',
  Hubb: 'houb, hob, al-hubb',
  Hulm: 'houlm, al-hulm',
  Salam: 'salaam, as-salam',
  Subhanallah: 'soubhanallah, subhan Allah, sobhanallah',
  Bismillah: 'bismilah, bismi Allah',
  'Allahu Akbar': 'Allah Akbar, Allahou Akbar, Allah ou Akbar',
  Nour: 'nur, noor',
  Rahma: 'rahmah, ar-rahma',
  Tawakkul: 'tawakkoul, tawakoul, tawakul',
  Alhamdulillah: 'hamdoulillah, al hamdoulillah, el hamdoulilah',
  'Alhamdulillah, la nuit': 'hamdoulillah, al hamdoulillah, el hamdoulilah',
  Ramadan: 'ramadhan',
  'Ahlan wa sahlan': 'ahlane wa sahlane',
  'Dou’a': 'douaa, dua, du’a',
  Wâw: 'waw',
  Yusr: 'yousr, youssr',
  Makkah: 'Mekka, La Mecque',
  'Ayat al-Kursi': 'ayatul kursi, ayat al koursi, ayat el koursi, ayatoul koursi',
  Hasbunallah: 'hasbounallah, hasbuna Allah',
  'Ar-Rahman': 'ar-Rahmane, Rahman',
  'Kun fayakun': 'kun faya kun, koun fayakoun',
  Tawfiq: 'tawfik, taoufik',
}

/** Les couleurs d'une affiche, la plus présente d'abord (trois au plus). La clé est son adresse. */
export const COLORS: Record<string, string[]> = {
  nour: ['Jaune', 'bleu'],
  rahma: ['Bleu', 'blanc cassé'],
  sabr: ['Vert', 'blanc cassé'],
  chukr: ['Rose', 'vert', 'rouge'],
  hubb: ['Rouge', 'blanc cassé'],
  tawakkul: ['Bleu clair', 'bleu nuit'],
  alhamdulillah: ['Beige', 'bleu', 'orange'],
  'alhamdulillah-nuit': ['Bleu nuit', 'beige', 'orange'],
  ramadan: ['Bleu nuit', 'blanc cassé'],
  'ahlan-wa-sahlan': ['Rouge', 'beige', 'vert'],
  darna: ['Terracotta', 'blanc cassé'],
  doua: ['Blanc', 'marron'],
  waw: ['Rose', 'jaune', 'blanc'],
  yusr: ['Blanc', 'noir', 'jaune'],
  makkah: ['Blanc cassé', 'noir', 'doré'],
  'ayat-al-kursi': ['Bleu nuit', 'bleu'],
  hasbunallah: ['Rouge', 'bleu clair'],
  'ar-rahman': ['Vert', 'rouge', 'bleu'],
  'kun-fayakun': ['Marron', 'blanc', 'bleu clair'],
  tawfiq: ['Beige', 'noir', 'rouge'],
  grenade: ['Blanc cassé', 'noir', 'rouge'],
  figue: ['Blanc cassé', 'noir', 'vert'],
  olive: ['Blanc cassé', 'noir', 'vert'],
  raisin: ['Blanc cassé', 'noir', 'violet'],
}

/**
 * Le titre d'un article dans Google Shopping et le catalogue Pinterest, avant sa taille : ce que c'est, le mot, son
 * sens. Les 70 premiers caractères comptent le plus, 150 au plus avec la taille. Ni prix, ni livraison, ni nom de
 * boutique. La clé est l'adresse de la fiche. À défaut : le titre de la page.
 */
export const FEED_TITLES: Record<string, string> = {
  // Tableaux encadrés
  'allahu-akbar-fond-dore': 'Tableau islam Allahu Akbar, fond pêche, calligraphie arabe',
  'allahu-akbar-fond-sombre': 'Tableau islam Allahu Akbar aquarelle, calligraphie arabe',
  'salam-paix': 'Tableau islam Salam, la paix, calligraphie arabe',
  'subhanallah-gloire': 'Tableau islam Subhanallah, gloire à Dieu, calligraphie arabe',
  'sabr-patience': 'Tableau islam Sabr, la patience, calligraphie arabe',
  'hubb-amour': 'Tableau Hubb, l’amour en arabe, calligraphie arabe',
  'hulm-reve': 'Tableau Hulm, le rêve en arabe, calligraphie arabe',
  'bismillah-aquarelle': 'Tableau islam Bismillah aquarelle, calligraphie arabe',
  'bismillah-fond-dore': 'Tableau islam Bismillah, fond pêche, calligraphie arabe',
  'subhanallah-aquarelle': 'Tableau islam Subhanallah aquarelle, calligraphie arabe',
  'trio-aquarelle-bismillah-subhanallah-allahuakbar': 'Lot de 3 tableaux islam Bismillah, Subhanallah, Allahu Akbar, aquarelle',
  'duo-bismillah-subhanallah': 'Lot de 2 tableaux islam Bismillah et Subhanallah, calligraphie arabe',
  'trio-chukr-sabr-hubb': 'Lot de 3 tableaux Chukr (shukr), Sabr et Hubb, calligraphie arabe',
  'trio-bismillah-subhanallah-allahuakbar': 'Lot de 3 tableaux islam Bismillah, Subhanallah, Allahu Akbar, fond pêche',
  'trio-sabr-chukr-tawakkul': 'Lot de 3 tableaux islam Sabr, Chukr et Tawakkul, calligraphie arabe',
  // Affiches sans cadre
  nour: 'Affiche islam Nour, la lumière, calligraphie arabe',
  rahma: 'Affiche islam Rahma, la miséricorde, calligraphie arabe',
  sabr: 'Affiche islam Sabr, la patience, calligraphie arabe',
  chukr: 'Affiche islam Chukr (shukr), la gratitude, calligraphie arabe',
  hubb: 'Affiche Hubb, l’amour en arabe, calligraphie arabe',
  tawakkul: 'Affiche islam Tawakkul, la confiance en Dieu, calligraphie arabe',
  alhamdulillah: 'Affiche islam Alhamdulillah, mosaïque beige, calligraphie arabe',
  'alhamdulillah-nuit': 'Affiche islam Alhamdulillah, mosaïque bleu nuit, calligraphie arabe',
  ramadan: 'Affiche Ramadan aux trente lunes, décoration murale, calligraphie arabe',
  'ahlan-wa-sahlan': 'Affiche orientale Ahlan wa sahlan, bienvenue en arabe, calligraphie arabe',
  darna: 'Affiche orientale Darna, chez nous en arabe, calligraphie arabe',
  doua: 'Affiche islam Dou’a, l’invocation, calligraphie arabe',
  waw: 'Affiche islam couple, la lettre Wâw en cœur, calligraphie arabe',
  yusr: 'Affiche islam Yusr, la facilité, calligraphie arabe minimaliste',
  makkah: 'Affiche islam Makkah, la Kaaba, calligraphie arabe',
  'ayat-al-kursi': 'Affiche islam Ayat al-Kursi, le verset du Trône, calligraphie arabe',
  hasbunallah: 'Affiche islam Hasbunallah wa ni’mal wakil, calligraphie arabe',
  'ar-rahman': 'Affiche islam sourate Ar-Rahman, calligraphie arabe',
  'kun-fayakun': 'Affiche islam Kun fayakun, calligraphie arabe moderne',
  tawfiq: 'Affiche islam Wa ma tawfiqi illa billah, la réussite, calligraphie arabe',
  grenade: 'Affiche cuisine Grenade, calligraphie arabe',
  figue: 'Affiche cuisine Figue, calligraphie arabe',
  olive: 'Affiche cuisine Olive, calligraphie arabe',
  raisin: 'Affiche cuisine Raisin, calligraphie arabe',
  'duo-hubb-rahma': 'Lot de 2 affiches Hubb et Rahma, l’amour et la miséricorde, calligraphie arabe',
  'duo-sabr-chukr': 'Lot de 2 affiches islam Sabr et Chukr (shukr), calligraphie arabe',
  'trio-nour-rahma-sabr': 'Lot de 3 affiches islam Nour, Rahma et Sabr, calligraphie arabe',
  'trio-chukr-hubb-tawakkul': 'Lot de 3 affiches islam Chukr (shukr), Hubb et Tawakkul, calligraphie arabe',
  'duo-kursi-hasbunallah': 'Lot de 2 affiches islam Ayat al-Kursi et Hasbunallah, calligraphie arabe',
  'trio-versets': 'Lot de 3 affiches islam Ayat al-Kursi, Hasbunallah et Ar-Rahman, calligraphie arabe',
  'duo-figue-olive': 'Lot de 2 affiches cuisine Figue et Olive, calligraphie arabe',
  'lot-verger': 'Lot de 4 affiches cuisine grenade, figue, olive, raisin, calligraphie arabe',
}
