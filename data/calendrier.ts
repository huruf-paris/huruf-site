/**
 * Le calendrier du Ramadan à colorier, offert : page /calendrier-ramadan. Les feuilles sont dans public/telechargements,
 * les images dans public/images/calendrier.
 * À refaire chaque année en novembre, avec les dates de data/moments.ts.
 */
export const CALENDAR = {
  path: '/calendrier-ramadan',
  /** Le dernier jour où l'accueil, le menu et les guides le montrent */
  until: '2027-03-08',
  a4: '/telechargements/calendrier-ramadan-2027-a4.pdf',
  a3: '/telechargements/calendrier-ramadan-2027-a3.pdf',
  undated: '/telechargements/calendrier-ramadan-sans-dates-a4.pdf',
  colored: '/images/calendrier/ville-coloriee.webp',
  blank: '/images/calendrier/ville-a-colorier.webp',
  list: '/images/calendrier/trente-choses.webp',
  /** Les trois feuilles ont la même taille */
  width: 1100,
  height: 1555,
  /** L'image d'un lien partagé (WhatsApp, Facebook) : 1200 × 630 */
  share: '/images/calendrier/partage.jpg',
}

/** Une petite chose à faire par jour : le même texte que la deuxième feuille */
export const THIRTY = [
  'Accroche ta ville au mur et écris ton nom dessus.',
  'Juste après le coucher du soleil, cherche le croissant de lune.',
  'Dis salam à toute la maison en te levant. Salam veut dire paix.',
  'Mets la table pour l’iftar.',
  'Appelle quelqu’un de ta famille qui habite loin.',
  'Range ta chambre sans qu’on te le demande.',
  'Compte les dattes : une pour chacun, et une pour un invité.',
  'Apprends un mot : Sabr, la patience. Laisse passer quelqu’un devant toi.',
  'Dessine ce que tu vois par la fenêtre quand le soleil se couche.',
  'Demande à un grand de te raconter un Ramadan de son enfance.',
  'Arrose une plante.',
  'Aide à préparer un plat.',
  'Porte une assiette de gâteaux à un voisin, avec un adulte.',
  'Regarde la lune ce soir : elle est presque toute ronde.',
  'Apprends un mot : Chukr, la gratitude. Dis merci à trois personnes.',
  'Choisis un jouet ou un livre à donner.',
  'Fais un dessin pour quelqu’un que tu aimes.',
  'Sers-toi juste ce que tu vas manger : ce soir, rien à jeter.',
  'Apprends un mot : Rahma, la miséricorde. Console quelqu’un qui est triste.',
  'Prête un jouet que tu aimes beaucoup.',
  'Lis une histoire à un plus petit, ou demande qu’on t’en lise une.',
  'Apprends un mot : Nour, la lumière. Dessine une lanterne allumée.',
  'Fais un compliment à quelqu’un.',
  'Rends un service sans dire que c’est toi.',
  'Cache un mot gentil dans la poche de quelqu’un.',
  'Apprends un mot : Hubb, l’amour. Fais un câlin à quelqu’un que tu aimes.',
  'Fabrique une carte pour l’Aïd.',
  'Aide à décorer la maison pour l’Aïd.',
  'Prépare tes habits de fête.',
  'Un jour de plus ! Raconte ton meilleur moment du mois.',
]
