/**
 * Une page par idée cadeau : /idees-cadeaux/mariage, /idees-cadeaux/naissance… Le tableau, son prix et la date limite
 * viennent de data/ideas.ts. Ici, ce que l'on cherche à savoir avant d'offrir.
 * Les mots pour la carte sont des textes connus, avec leur source, lus le 20/12/2026 : n'en ajouter aucun sans l'avoir lu.
 * Aucune promesse (protection, chance, baraka), rien sur l'emballage, et personne n'est « il » ou « elle ».
 */
import { listedProducts, priceOf } from './products'

export interface CardText {
  /** Quand l'écrire : « Après une Omra » */
  when: string
  /** Comme on le dit en arabe, en lettres latines */
  said?: string
  text: string
  from?: string
  url?: string
}

export interface GiftGuide {
  h1: string
  /** Titre pour Google, 55 caractères au plus : les mots que les gens tapent */
  seo: string
  desc: string
  /** Le moment vécu, avant le tableau */
  sub: string
  intro: string[]
  /** Des conseils, du plus utile au moins utile. À la fin : les fiches des mots nommés, montrées dessous avec leur prix */
  tips: [string, string, string[]?][]
  /** Des pages utiles pour ce moment-là, sous les conseils : adresse, texte */
  links?: [string, string][]
  posters: string[]
  card: CardText[]
  faq: [string, string][]
}

const HAMIDULLAH = 'traduction de Muhammad Hamidullah'

/** Le trio encadré le moins cher, partagé à plusieurs, arrondi à l'euro du dessus : les prix cités suivent le catalogue */
const each = (people: number) => {
  const trios = listedProducts().filter((p) => p.bundleSize === 3)
  return Math.ceil(Math.min(...trios.map((p) => priceOf(p, Date.now()))) / people)
}

export const GUIDES: Record<string, GiftGuide> = {
  parents: {
    h1: 'Cadeau pour vos parents',
    seo: 'Cadeau islam pour maman, papa ou vos deux parents',
    desc: 'Vos parents n’ont besoin de rien ? Un mot en calligraphie arabe pour le mur du salon, ce qu’il faut regarder avant de choisir, et les mots pour la carte.',
    sub: 'Ils répondent toujours que ce n’est pas la peine.',
    intro: [
      'On leur demande ce qui leur ferait plaisir, ils n’ont besoin de rien. Alors on achète un parfum ou une écharpe, qui rejoint les autres dans l’armoire.',
      'Un mot au mur du salon, ils le voient tous les jours. Et ceux qui passent les voir demandent d’où il vient.',
    ],
    tips: [
      ['Pour maman', 'Hubb, l’amour, déjà encadré. Ou Rahma, la miséricorde : en arabe, ce mot vient de la même racine que « rahim », le ventre de la mère.', ['/boutique/hubb-amour', '/affiches/rahma']],
      ['Pour papa', 'Sabr, la patience : il en a fallu pour nous élever. Ou Alhamdulillah, en affiche.', ['/boutique/sabr-patience', '/affiches/alhamdulillah']],
      ['Regardez leur mur', 'Retrouvez une photo prise chez eux. Au-dessus du canapé, il faut un trio : un seul petit cadre s’y perd. Près d’une porte ou d’une commode, un tableau suffit.'],
      ['Prenez-le déjà encadré', 'Ils n’auront rien à acheter ni à monter. L’attache est fournie, il ne manque qu’un clou.'],
      ['Accordez le bois aux meubles', 'Des meubles foncés : le noyer. Des meubles clairs : le bois naturel. Les deux sont au même prix.'],
      ['Partagez avec vos frères et sœurs', `À trois, un trio encadré revient à ${each(3)} € chacun au plus, livraison comprise.`],
    ],
    posters: ['alhamdulillah', 'rahma', 'doua', 'duo-sabr-chukr'],
    card: [
      { when: 'Avec vos mots', text: 'Merci pour votre patience, et pour tout ce que nous n’avons pas vu.' },
      {
        when: 'Un verset',
        text: '« Seigneur ! Fais-leur, à tous deux, miséricorde comme ils m’ont élevé tout petit ! »',
        from: `Coran, sourate 17, extrait du verset 24, ${HAMIDULLAH}`,
        url: 'https://quran.com/fr/17:24',
      },
    ],
    faq: [
      ['À quelle occasion ?', 'L’Aïd, un retour de voyage, la fête des mères (dimanche 30 mai 2027), un déménagement. Ou un jour ordinaire : c’est souvent celui qui surprend le plus.'],
    ],
  },

  mariage: {
    h1: 'Cadeau mariage musulman',
    seo: 'Cadeau mariage musulman : une idée qui reste au mur',
    desc: 'Un cadeau de mariage musulman qui reste quand l’enveloppe est oubliée : quels mots choisir, quelle taille, quel budget, et ce que l’on écrit sur la carte.',
    sub: 'L’enveloppe aide. Le tableau reste.',
    intro: [
      'Le soir du mariage, on glisse une enveloppe dans une boîte, avec cent autres. Elle aide, et c’est très bien. Deux ans plus tard, plus personne ne sait qui a donné quoi.',
      'Un tableau s’accroche dans leur premier chez-eux. Chaque fois qu’ils passent devant, ils savent de qui il vient.',
    ],
    tips: [
      ['Vous ne connaissez pas leur appartement', 'Restez sur deux tableaux de 30 × 40 cm. Ils trouvent leur place partout : dans une entrée, au-dessus d’une commode, dans un couloir.'],
      ['Vous avez vu leur salon', 'Au-dessus du canapé, prenez un trio. Il faut un peu plus d’un mètre de mur.', ['/boutique/trio-chukr-sabr-hubb']],
      ['Vous êtes un groupe d’amis', `À quatre, un trio encadré revient à ${each(4)} € par personne au plus, livraison comprise.`],
      ['Vous tenez à l’enveloppe', 'Glissez-la dans la carte. L’un n’empêche pas l’autre.'],
    ],
    posters: ['waw', 'duo-hubb-rahma', 'hubb', 'darna'],
    card: [
      {
        when: 'Ce que l’on dit aux mariés',
        said: 'Barak Allahou laka, wa baraka ʿalayka, wa jamaʿa baynakouma fi khayr',
        text: 'Que Dieu te bénisse, qu’Il répande Sa bénédiction sur toi, et qu’Il vous unisse dans le bien.',
        from: 'Les mots du Prophète aux jeunes mariés, hadith rapporté par Tirmidhi, n° 1091',
        url: 'https://quranx.com/Hadith/Tirmidhi/Reference/Hadith-1091',
      },
      {
        when: 'Un verset',
        text: '« … et Il a mis entre vous de l’affection et de la bonté. »',
        from: `Coran, sourate 30, extrait du verset 21, ${HAMIDULLAH}`,
        url: 'https://quran.com/fr/30:21',
      },
      { when: 'Avec vos mots', text: 'Beaucoup d’amour, et de la patience les jours où il en faudra.' },
    ],
    faq: [
      ['Peut-on offrir un verset du Coran ?', 'Oui, s’il sera bien placé : en hauteur, dans une pièce propre, jamais dans une salle de bains. Dans le doute, un mot comme Hubb ou Sabr va partout.'],
      ['Quand le faire livrer ?', 'Une semaine avant le mariage environ. Le retour est possible pendant 14 jours après la réception, s’ils ont déjà le même.'],
    ],
  },

  naissance: {
    h1: 'Cadeau naissance musulman',
    seo: 'Cadeau naissance musulman : un mot pour sa chambre',
    desc: 'Un cadeau de naissance qui ne sera pas trop petit dans trois mois : un mot en calligraphie arabe pour la chambre, où l’accrocher, et que dire aux parents.',
    sub: 'Des bodies, ils en ont déjà vingt.',
    intro: [
      'Les premiers jours, la maison est pleine de monde et de paquets. Puis chacun rentre chez soi. Il reste une petite chambre, des nuits courtes, et un bébé qui regarde la lumière sur le mur.',
      'Un mot accroché maintenant sera encore là quand l’enfant apprendra à lire.',
    ],
    tips: [
      ['Attendez deux ou trois semaines', 'Les visites sont finies, les parents soufflent un peu. Un paquet qui arrive à ce moment-là fait encore plus plaisir.'],
      ['Un mot qui est aussi un prénom', 'Nour, Rahma et Tawfiq sont aussi des prénoms. Si c’est celui du bébé, le choix est fait.', ['/affiches/nour', '/affiches/rahma', '/affiches/tawfiq']],
      ['Jamais juste au-dessus du lit', 'Accrochez-le sur le mur d’en face : le bébé le voit, et rien ne peut tomber dans le lit.'],
      ['Le format', 'Dans une petite chambre, 30 × 40 cm suffit. Au-dessus d’une commode à langer, deux cadres côte à côte remplissent le mur.'],
    ],
    posters: ['nour', 'rahma', 'hubb', 'doua'],
    card: [
      {
        when: 'Ce que l’on dit aux parents',
        said: 'Baraka Allahou laka fil mawhoubi lak',
        text: 'Que Dieu bénisse pour toi l’enfant qui t’a été donné.',
        from: 'Formule attribuée à al-Hasan al-Basri, un savant des premiers siècles. Ce n’est pas un hadith.',
      },
      { when: 'Plus court', said: 'Mabrouk', text: 'Félicitations.' },
      { when: 'Pour plus tard', text: 'Ce mot était déjà au mur quand tu ne savais pas encore lire.' },
    ],
    faq: [
      ['Fille ou garçon ?', 'Les mots vont aux deux. Regardez plutôt les couleurs de la chambre : en affiche, Nour est jaune et bleu, Rahma est bleu, Hubb est rouge.'],
      ['Pouvez-vous écrire le prénom du bébé ?', 'Non, nous ne faisons plus de pièces sur mesure. Mais Nour, Rahma et Tawfiq sont aussi des prénoms.'],
    ],
  },

  maison: {
    h1: 'Cadeau de crémaillère',
    seo: 'Idée cadeau crémaillère : un mot arabe pour l’entrée',
    desc: 'Crémaillère, nouvelle maison, premier appartement : quel mot en calligraphie arabe offrir à un couple ou à une famille, à plusieurs ou non, et quoi écrire sur la carte.',
    sub: 'Le premier cadre que l’on accroche, on s’en souvient.',
    intro: [
      'Le premier soir, il y a des cartons partout, on mange par terre et chaque pièce résonne. Les murs, on verra plus tard. Six mois après, ils sont toujours vides.',
      'À la crémaillère, tout le monde apporte une plante ou une bougie. Un mot pour l’entrée, il n’y en aura qu’un.',
    ],
    tips: [
      ['Vous ne connaissez pas leurs goûts', 'Darna, « chez nous », ou Ahlan wa sahlan, « bienvenue ». Ce ne sont pas des prières : ces mots vont dans toutes les maisons.', ['/affiches/darna', '/affiches/ahlan-wa-sahlan']],
      ['Pour un couple', 'Hubb, l’amour, et Sabr, la patience : deux tableaux assortis. Ils vont dans une entrée comme au-dessus du lit.', ['/boutique/hubb-amour', '/boutique/sabr-patience']],
      ['Pour un couple musulman', 'Alhamdulillah, « la louange est à Allah » : on le dit en posant le dernier carton. Ou Bismillah, « au nom de Dieu », pour commencer.', ['/affiches/alhamdulillah', '/boutique/bismillah-fond-dore']],
      ['Vous venez à plusieurs', `À quatre, un trio encadré revient à ${each(4)} € par personne au plus, livraison comprise.`],
      ['À la hauteur des yeux', 'Le centre du tableau à 1,50 m du sol environ. C’est plus bas que ce que l’on croit.'],
      ['Si c’est une location', 'Une affiche sans cadre tient avec des languettes adhésives, sans percer. Un tableau encadré demande un clou.'],
      ['Pour la cuisine', 'La grenade, la figue, l’olive ou le raisin : des fruits nommés dans le Coran, en affiche.', ['/affiches/grenade', '/affiches/lot-verger']],
      ['Pour un commerce qui ouvre', 'Bismillah, « au nom de Dieu » : ce sont les mots avec lesquels on commence.', ['/boutique/bismillah-fond-dore']],
    ],
    posters: ['darna', 'ahlan-wa-sahlan', 'alhamdulillah', 'lot-verger'],
    card: [
      {
        when: 'Un verset',
        text: '« Quand donc vous entrez dans des maisons, adressez-vous mutuellement des salutations venant d’Allah, bénies et agréables. »',
        from: `Coran, sourate 24, extrait du verset 61, ${HAMIDULLAH}`,
        url: 'https://quran.com/fr/24:61',
      },
      { when: 'Avec vos mots', text: 'Que cette maison soit pleine de monde, et calme quand il le faut.' },
    ],
    faq: [
      ['Quel mot pour une entrée ?', 'Salam, la paix, en tableau encadré. En affiche : Darna, « chez nous », ou Ahlan wa sahlan, « bienvenue ».'],
      ['Et sans connaître leurs couleurs ?', 'Un fond clair et un cadre en bois naturel vont avec presque tout.'],
    ],
  },

  'ramadan-aid': {
    h1: 'Cadeau Aïd et Ramadan 2027',
    seo: 'Cadeau Aïd 2027 : idées homme, femme et maman',
    desc: 'Quoi offrir pour l’Aïd el-Fitr, le 9 mars 2027 ? Des idées de cadeau pour un homme, une femme, une maman ou des amis, quand commander, et les mots pour la carte.',
    sub: 'L’Aïd el-Fitr est annoncé pour le mardi 9 mars 2027.',
    intro: [
      'À l’Aïd, les enfants ont leurs cadeaux. Les adultes se partagent les gâteaux, et c’est tout. Pourtant, quelqu’un a cuisiné tous les soirs pendant un mois.',
      'Offrez avant la fête plutôt que le jour même : le mur est prêt quand les invités arrivent.',
    ],
    tips: [
      ['Pour un homme', 'Un mari, un frère, un père : Tawakkul, la confiance en Dieu, en affiche face au bureau. Ou Allahu Akbar sur fond pêche, déjà encadré, pour le salon.', ['/affiches/tawakkul', '/boutique/allahu-akbar-fond-dore']],
      ['Pour une femme', 'Une épouse, une sœur, une amie : Hubb, l’amour, en tableau pour la chambre. Ou Nour, la lumière, en affiche jaune et bleue.', ['/boutique/hubb-amour', '/affiches/nour']],
      ['Pour maman', 'Rahma, la miséricorde : le mot vient de la même racine que « rahim », le ventre de la mère. Ou Chukr, Sabr et Hubb en trio, avec vos frères et sœurs.', ['/affiches/rahma', '/boutique/trio-chukr-sabr-hubb']],
      ['Pour ceux qui reçoivent', 'Un trio au-dessus du canapé. C’est là que tout le monde s’assoit, et c’est ce que l’on voit sur les photos.', ['/boutique/trio-bismillah-subhanallah-allahuakbar']],
      ['Pour des amis, des voisins', 'Ahlan wa sahlan, « bienvenue », en petite taille : 21 × 30 cm. Dans un petit cadre, l’affiche tient sur une étagère.', ['/affiches/ahlan-wa-sahlan']],
      ['Pour les enfants', 'Notre calendrier du Ramadan à colorier : une fenêtre par soir. Il est gratuit et s’imprime à la maison.'],
      ['Pour chez vous', 'Un seul cadre et deux affiches de la même taille : Ramadan pendant le mois, Alhamdulillah le reste de l’année.', ['/affiches/ramadan', '/affiches/alhamdulillah']],
    ],
    links: [
      ['/calendrier-ramadan', 'Le calendrier à colorier'],
      ['/aid-moubarak', 'Aïd moubarak : quoi répondre, et quatre cartes gratuites'],
      ['/ramadan', 'Les horaires du Ramadan 2027, par ville'],
    ],
    posters: ['alhamdulillah', 'rahma', 'tawakkul', 'nour', 'ramadan', 'ahlan-wa-sahlan', 'alhamdulillah-nuit', 'doua'],
    card: [
      {
        when: 'Le jour de l’Aïd',
        said: 'Taqabbal Allahou minna wa minkoum',
        text: 'Que Dieu accepte de nous et de vous.',
        from: 'Les compagnons du Prophète se le disaient les jours de fête, d’après Jubayr ibn Nufayr. Ibn Hajar juge la chaîne bonne.',
      },
      { when: 'Plus court', said: 'Aïd moubarak', text: 'Fête bénie.' },
      { when: 'Pendant le mois', said: 'Ramadan moubarak', text: 'Ramadan béni.' },
    ],
    faq: [['Et pour l’Aïd al-Adha ?', 'Il est attendu vers le 16 ou le 17 mai 2027. Les mêmes mots conviennent, et Makkah si un proche fait le Hajj.']],
  },

  'moment-difficile': {
    h1: 'Dans un moment difficile',
    seo: 'Deuil, maladie, attente : quoi offrir, quoi écrire',
    desc: 'Un deuil, une maladie, une longue attente : quand venir, quoi offrir, et les mots à écrire, en français et en arabe, avec leur source. Sabr, la patience.',
    sub: 'On ne sait pas quoi dire, alors on n’ose plus appeler.',
    intro: [
      'Les premiers jours, tout le monde est là. Un mois plus tard, le téléphone ne sonne plus beaucoup. C’est souvent à ce moment-là qu’un paquet fait du bien.',
      'Sabr ne dit pas « ça va passer ». Il dit : je sais que c’est long, et je suis là.',
    ],
    tips: [
      ['Un repas d’abord', 'Après un deuil, apportez un plat, pas un cadeau. Le tableau viendra plus tard, quand la maison se vide.'],
      ['Un seul, et sobre', 'Un tableau, pas un lot. Un mot que l’on peut regarder sans avoir à en parler.'],
      ['Choisissez le mot', 'Sabr, la patience, pour ce qui dure. Yusr, la facilité, quand on voit un peu le bout. Hasbunallah, « Allah nous suffit », quand on a déjà tout essayé.', ['/boutique/sabr-patience', '/affiches/yusr', '/affiches/hasbunallah']],
      ['Dans le doute', 'Écrivez seulement. Trois lignes à la main valent mieux qu’un cadeau qui tombe mal.'],
    ],
    posters: ['yusr', 'hasbunallah', 'sabr', 'tawakkul'],
    card: [
      {
        when: 'Après un deuil',
        said: 'Inna lillahi wa inna ilayhi rajiʿoun',
        text: '« Certes nous sommes à Allah, et c’est à Lui que nous retournerons. »',
        from: `Coran, sourate 2, extrait du verset 156, ${HAMIDULLAH}`,
        url: 'https://quran.com/fr/2:156',
      },
      {
        when: 'Pendant une maladie',
        said: 'La ba’sa, tahouroun in cha Allah',
        text: 'Pas de mal : une purification, si Dieu le veut.',
        from: 'Les mots du Prophète à un malade qu’il visitait, hadith rapporté par Boukhari, n° 5656',
        url: 'https://quranx.com/Hadith/Bukhari/DarusSalam/Hadith-5656',
      },
      {
        when: 'Pendant une longue attente',
        text: '« À côté de la difficulté est, certes, une facilité ! »',
        from: `Coran, sourate 94, verset 5, ${HAMIDULLAH}`,
        url: 'https://quran.com/fr/94:5',
      },
    ],
    faq: [
      ['Que veut dire Sabr ?', 'La patience, mais une patience qui tient bon : on continue, même quand c’est long. Le mot revient souvent dans le Coran.'],
      ['Est-ce déplacé d’offrir un tableau après un deuil ?', 'Cela dépend de la personne. Entre proches, non. Sinon, une carte et un repas suffisent.'],
    ],
  },

  omra: {
    h1: 'Cadeau retour de Omra ou de Hajj',
    seo: 'Cadeau retour Omra ou Hajj : quoi offrir ?',
    desc: 'Avant le départ, au retour : quoi offrir à un proche qui part à La Mecque ou qui en revient, et ce que l’on dit pour un Hajj ou pour une Omra.',
    sub: 'On revient avec des dattes pour tout le monde. Et pour soi ?',
    intro: [
      'Les valises sont pleines d’eau de Zamzam, de dattes, de petits souvenirs pour la famille. On raconte, on distribue. Une semaine après, le travail a repris, et il reste les photos dans le téléphone.',
      'Un mot au mur garde le voyage à la maison.',
    ],
    tips: [
      ['Avant le départ', 'Des choses légères et utiles : une gourde qui se plie, un savon et une crème sans parfum, un petit carnet. Pas un tableau, il attendra le retour.'],
      ['Au retour', 'Laissez passer deux ou trois jours, le temps de dormir. Puis venez avec le tableau, et accrochez-le ensemble.'],
      ['Où le mettre', 'Au salon ou dans un coin calme, en hauteur.'],
      ['Pour un grand mur', 'Makkah, en affiche sans cadre, existe jusqu’à 61 × 91 cm.', ['/affiches/makkah']],
    ],
    posters: ['makkah', 'ayat-al-kursi', 'doua', 'alhamdulillah'],
    card: [
      { when: 'Après un Hajj', said: 'Hajj mabrour wa saʿy machkour', text: 'Un Hajj accepté et un effort récompensé.', from: 'Formule d’usage, pour le Hajj seulement' },
      { when: 'Après une Omra', said: 'Taqabbal Allah', text: 'Que Dieu accepte.', from: 'Formule d’usage' },
      { when: 'À la porte, en ouvrant', said: 'Al-hamdou lillah ʿala as-salama', text: 'Louange à Dieu pour ce bon retour.', from: 'Formule d’usage' },
    ],
    faq: [
      ['Quand a lieu le Hajj en 2027 ?', 'En mai. L’Aïd al-Adha est attendu vers le 16 ou le 17 mai 2027 ; la date exacte est annoncée peu avant.'],
      ['Le même cadeau pour une Omra et pour un Hajj ?', 'Oui. C’est la carte qui change : « Hajj mabrour » se dit pour le Hajj.'],
    ],
  },

  etudes: {
    h1: 'Cadeau pour les études',
    seo: 'Cadeau réussite et études : un mot face au bureau',
    desc: 'Bac, concours, première année loin de la maison : quel mot en calligraphie arabe accrocher face au bureau, à quelle hauteur, et quoi écrire sur la carte.',
    sub: 'Le soir, il ne reste qu’une lampe et un cours à finir.',
    intro: [
      'Il est onze heures, tout le monde dort, et il reste deux chapitres. On lève les yeux du bureau : un mur blanc, un planning, une prise.',
      'C’est le mur que l’on regarde le plus de toute l’année. Autant y mettre un mot.',
    ],
    tips: [
      ['Avant l’examen', 'Sabr, la patience. Ou Tawfiq, la réussite que l’on demande à Dieu.', ['/boutique/sabr-patience', '/affiches/tawfiq']],
      ['Après les résultats', 'Alhamdulillah. Que ce soit gagné ou à refaire.', ['/affiches/alhamdulillah']],
      ['À la bonne hauteur', 'Assis, les yeux sont à 1,20 m du sol environ. Accrochez-le là, pas plus haut.'],
      ['Pour une petite chambre', 'Une affiche sans cadre tient sans percer, et elle suit au prochain déménagement.'],
    ],
    posters: ['tawfiq', 'kun-fayakun', 'yusr', 'tawakkul'],
    card: [
      { when: 'Un verset', text: '« Mon Seigneur, accrois mon savoir. »', from: 'Coran, sourate 20, fin du verset 114', url: 'https://quran.com/fr/20:114' },
      { when: 'Avec vos mots', text: 'Tu as fait ta part. Dors, maintenant.' },
    ],
    faq: [
      ['Quelle différence entre Tawfiq et Tawakkul ?', 'Tawfiq, c’est la réussite que l’on demande à Dieu. Tawakkul, c’est la confiance : on a fait sa part, et on s’en remet à Lui.'],
      ['Et pour fêter un diplôme ?', 'Alhamdulillah en affiche, ou Hulm, le rêve, en tableau encadré.'],
    ],
  },
}
