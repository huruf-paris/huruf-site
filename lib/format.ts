/** 34.99 → « 34,99 € » (espace insécable : le signe € ne passe jamais seul à la ligne) */
export const eur = (n: number) => n.toFixed(2).replace('.', ',') + '\u00a0€'

/** 30 → « 30 € », 32.5 → « 32,50 € » */
export const eurShort = (n: number) => (Math.round(n * 100) % 100 === 0 ? `${Math.round(n)}\u00a0€` : eur(n))

/** Textes pour Google et les flux : les espaces insécables du site redeviennent des espaces normales */
export const plain = (s: string) => s.replace(/\u00a0/g, ' ')

/** Les espaces qui ne se coupent pas, mises d'un coup dans un long texte : « mot », « ? », « : », 30 × 40 cm, 9 mars */
export const fr = (s: string) =>
  s
    .replace(/« /g, '«\u00a0')
    .replace(/ (?=[»?!:;€%])/g, '\u00a0')
    .replace(/(\d) (?=×|cm\b|m\b|jours\b|janvier\b|février\b|mars\b|mai\b)/g, '$1\u00a0')
    .replace(/× (?=\d)/g, '×\u00a0')
