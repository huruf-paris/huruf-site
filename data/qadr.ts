/**
 * La nuit du destin : la sourate al-Qadr (97) et l'invocation apprise à Aïcha. Fichier écrit par calligraphie/textes/qadr : ne rien retoucher à la main.
 * Arabe : mushaf de Médine, comparé signe par signe sur QuranEnc.com, Quran.com et Tanzil.net.
 * Français de la sourate : Muhammad Hamidullah, QuranEnc.com, V1.0.5, sans aucun changement. Phonétique : la nôtre.
 */
export const BASMALA = 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ'

/** [arabe, phonétique, français] */
export const SOURATE: [string, string, string][] = [
  [
    'إِنَّآ أَنزَلۡنَٰهُ فِى لَيۡلَةِ ٱلۡقَدۡرِ',
    'innâ anzalnâhou fî laylatil-qadr',
    'Nous l’avons certes, fait descendre (le Coran) pendant la nuit d’Al-Qadr (du Destin).',
  ],
  [
    'وَمَآ أَدۡرَىٰكَ مَا لَيۡلَةُ ٱلۡقَدۡرِ',
    'wa mâ adrâka mâ laylatoul-qadr',
    'Et qui te dira ce qu’est la nuit d’Al-Qadr ?',
  ],
  [
    'لَيۡلَةُ ٱلۡقَدۡرِ خَيۡرࣱ مِّنۡ أَلۡفِ شَهۡرࣲ',
    'laylatoul-qadri khayroun min alfi chahr',
    'La nuit d’Al-Qadr est meilleure que mille mois.',
  ],
  [
    'تَنَزَّلُ ٱلۡمَلَٰٓئِكَةُ وَٱلرُّوحُ فِيهَا بِإِذۡنِ رَبِّهِم مِّن كُلِّ أَمۡرࣲ',
    'tanazzaloul-malâ’ikatou war-roûhou fîhâ bi-idhni rabbihim min koulli amr',
    'Durant celle-ci descendent les Anges ainsi que l’Esprit[1], par permission de leur Seigneur pour tout ordre.',
  ],
  [
    'سَلَٰمٌ هِىَ حَتَّىٰ مَطۡلَعِ ٱلۡفَجۡرِ',
    'salâmoun hiya hattâ matla‘il-fajr',
    'Elle est paix et salut jusqu’à l’apparition de l’aube.',
  ],
]

export const NOTE = '[1] L’Esprit: l’Ange Gabriel.'

/** Ibn Majah, 3850. Le sens est de nous. */
export const INVOCATION = {
  ar: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
  phonetique: 'Allâhoumma innaka ‘afouwwoun, touhibboul-‘afwa, fa‘fou ‘annî',
  sens: 'Ô Allah, Tu es Celui qui pardonne et Tu aimes le pardon, alors pardonne-moi.',
}
