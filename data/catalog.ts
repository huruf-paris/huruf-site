import { affiches } from './affiches'
import { products, type Product } from './products'

/**
 * Tout ce qui peut se trouver dans un panier ou dans une commande : les tableaux encadrés et les affiches
 * sans cadre. Les listes de la boutique ne s'en servent jamais : les deux gammes ne se mélangent pas.
 */
export const catalog: Product[] = [...products, ...affiches]

export const findProduct = (id: unknown): Product | undefined =>
  typeof id === 'string' ? catalog.find((p) => p.id === id) : undefined
