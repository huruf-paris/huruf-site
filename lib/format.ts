/** 34.99 → « 34,99 € » */
export const eur = (n: number) => n.toFixed(2).replace('.', ',') + ' €'
