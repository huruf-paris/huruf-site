'use client'

import React, { createContext, useContext, useReducer, useCallback, useEffect, useMemo } from 'react'
import { DEFAULT_FORMAT, isValidFormat, products, type Format, type Product } from '@/data/products'
import { WOODS } from '@/data/site'

export interface CartItem {
  product: Product
  format: Format
  /** Ancien « lot de 3 du même tableau » : plus proposé, gardé pour les anciens paniers */
  isLot: boolean
  quantity: number
  unitPrice: number
  /** Teinte du cadre telle qu'elle part dans la commande : « Noyer » ou « Bois naturel » */
  frameColor: string
}

/** Quantité maximale par ligne (la même limite que le paiement) */
export const MAX_QTY = 10

/** Une ligne = un tableau + un format + une teinte de cadre */
export const lineKey = (i: Pick<CartItem, 'format' | 'isLot' | 'frameColor'> & { product: { id: string } }) =>
  `${i.product.id}-${i.format}-${i.isLot}-${i.frameColor}`

interface CartState {
  items: CartItem[]
  // Devient true une fois la lecture du panier sauvegardé (localStorage) terminée.
  // Tant que c'est false, on n'écrit rien pour éviter d'écraser un panier existant
  // avec le tableau vide de l'état initial.
  hydrated: boolean
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; key: string }
  | { type: 'UPDATE_QUANTITY'; key: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE'; payload: CartItem[] }

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const key = lineKey(action.payload)
      const existing = state.items.findIndex((i) => lineKey(i) === key)
      if (existing >= 0) {
        const updated = [...state.items]
        updated[existing] = {
          ...updated[existing],
          quantity: Math.min(MAX_QTY, updated[existing].quantity + action.payload.quantity),
        }
        return { ...state, items: updated }
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: Math.min(MAX_QTY, action.payload.quantity) }],
      }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => lineKey(i) !== action.key) }
    case 'UPDATE_QUANTITY': {
      if (action.quantity < 1) return { ...state, items: state.items.filter((i) => lineKey(i) !== action.key) }
      return {
        ...state,
        items: state.items.map((i) =>
          lineKey(i) === action.key ? { ...i, quantity: Math.min(MAX_QTY, action.quantity) } : i
        ),
      }
    }
    case 'CLEAR_CART':
      return { ...state, items: [] }
    case 'HYDRATE':
      return { ...state, items: action.payload, hydrated: true }
    default:
      return state
  }
}

const CART_STORAGE_KEY = 'huruf_cart'

/** Prix du catalogue (le paiement le recalcule de toute façon côté serveur). */
const catalogPrice = (product: Product, isLot: boolean) =>
  isLot ? product.prices[DEFAULT_FORMAT].lot3 : product.prices[DEFAULT_FORMAT].single

/**
 * Remet d'aplomb un panier sauvegardé :
 * - produit retiré ou en rupture de stock : la ligne est écartée (le paiement la refuserait) ;
 * - ancien format (40x60, 50x70) : rattaché au 30 × 40 cm ;
 * - anciennes teintes de cadre (noir, doré, blanc) : remplacées par le noyer,
 *   la teinte par défaut, qui s'affiche dans le panier avant le paiement ;
 * - prix : celui du catalogue actuel ;
 * - lignes identiques : quantités additionnées (10 au plus).
 */
function migrateSavedItems(saved: unknown[]): CartItem[] {
  const result = new Map<string, CartItem>()

  for (const entry of saved) {
    if (typeof entry !== 'object' || entry === null) continue
    const item = entry as Partial<CartItem> & { product?: { id?: string } }

    const product = products.find((p) => p.id === item.product?.id)
    if (!product || product.outOfStock) continue

    const isLot = Boolean(item.isLot) && !product.isBundle
    const quantity = Math.max(1, Math.min(MAX_QTY, Math.round(Number(item.quantity) || 1)))
    const migrated: CartItem = {
      product,
      format: isValidFormat(item.format) ? item.format : DEFAULT_FORMAT,
      isLot,
      quantity,
      unitPrice: catalogPrice(product, isLot),
      frameColor: item.frameColor === WOODS.naturel.label ? WOODS.naturel.label : WOODS.noyer.label,
    }

    const key = lineKey(migrated)
    const existing = result.get(key)
    result.set(
      key,
      existing ? { ...existing, quantity: Math.min(MAX_QTY, existing.quantity + migrated.quantity) } : migrated
    )
  }

  return Array.from(result.values())
}

interface CartContextValue {
  items: CartItem[]
  hydrated: boolean
  /** Nombre d'articles (un lot compte pour un article) */
  itemCount: number
  subtotal: number
  addItem: (item: CartItem) => void
  removeItem: (key: string) => void
  updateQuantity: (key: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], hydrated: false })

  // Restaure le panier sauvegardé au premier chargement (une seule fois).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY)
      const items = saved ? JSON.parse(saved) : []
      dispatch({ type: 'HYDRATE', payload: Array.isArray(items) ? migrateSavedItems(items) : [] })
    } catch {
      // Navigation privée / stockage bloqué / données corrompues : on repart d'un panier vide.
      dispatch({ type: 'HYDRATE', payload: [] })
    }
  }, [])

  // Sauvegarde à chaque changement, mais seulement après la restauration ci-dessus.
  useEffect(() => {
    if (!state.hydrated) return
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items))
    } catch {
      // Stockage plein ou bloqué : le panier reste utilisable pour la visite.
    }
  }, [state.items, state.hydrated])

  const addItem = useCallback((item: CartItem) => dispatch({ type: 'ADD_ITEM', payload: item }), [])
  const removeItem = useCallback((key: string) => dispatch({ type: 'REMOVE_ITEM', key }), [])
  const updateQuantity = useCallback(
    (key: string, quantity: number) => dispatch({ type: 'UPDATE_QUANTITY', key, quantity }),
    []
  )
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), [])

  const value = useMemo<CartContextValue>(() => {
    const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
    const subtotal = state.items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
    return {
      items: state.items,
      hydrated: state.hydrated,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }
  }, [state.items, state.hydrated, addItem, removeItem, updateQuantity, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
