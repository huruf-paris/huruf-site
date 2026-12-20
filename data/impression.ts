/**
 * Pour le mail de commande interne : quel papier commander, quels fichiers imprimer.
 * Seulement côté serveur (app/api/webhook, lib/emails.ts) : aucune page n'importe ce fichier.
 */
import { FORMATS, type Format, type Product } from './products'

export const PAPER_ORDER = 'papier photo 200 g, finition film mat'

/** Le dossier de chaque affiche. Dedans, un dossier par taille. */
const FOLDERS: Record<string, string> = {
  'affiche-nour': '2 - Les mots/Nour',
  'affiche-rahma': '2 - Les mots/Rahma',
  'affiche-sabr': '2 - Les mots/Sabr',
  'affiche-chukr': '2 - Les mots/Chukr',
  'affiche-hubb': '2 - Les mots/Hubb',
  'affiche-tawakkul': '2 - Les mots/Tawakkul',
  'affiche-makkah': '3 - Makkah/Makkah',
  'affiche-ayat-al-kursi': '4 - Les versets/Ayat al-Kursi',
  'affiche-hasbunallah': '4 - Les versets/Hasbunallah',
  'affiche-ar-rahman': '4 - Les versets/Ar-Rahman',
  'affiche-grenade': '1 - Le verger/Grenade',
  'affiche-figue': '1 - Le verger/Figue',
  'affiche-olive': '1 - Le verger/Olive',
  'affiche-raisin': '1 - Le verger/Raisin',
}

/** Les dossiers d'une affiche, ou de chaque affiche d'un lot, de gauche à droite */
export const printFolders = (p: Product): string[] => (p.contains ?? [p.id]).map((id) => FOLDERS[id])

/** « 2 - Les mots > Nour > 50 x 70 cm » */
export const printPaths = (p: Product, format: Format): string[] =>
  printFolders(p).map((dir) => `${dir.replace('/', ' > ')} > ${FORMATS[format].replace('×', 'x')}`)
