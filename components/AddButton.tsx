'use client'

import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { inWood, useAdd } from './useAdd'
import type { Product, Wood } from '@/data/products'
import { shownCardImage } from '@/lib/cardImage'
import { MOTION } from '@/lib/motion'

interface Props extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'onClick'> {
  products: Product[]
  /** D'où vient l'ajout (Google Analytics) */
  list: string
  wood?: Wood
  children?: React.ReactNode
}

/** Le bouton « Ajouter » d'une carte : un appui met l'article au panier, cadre noyer sauf autre choix. */
export default function AddButton({ products, list, wood = 'noyer', children = 'Ajouter', className = 'btn ghost', ...rest }: Props) {
  const add = useAdd()
  const [ok, setOk] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    add(products, inWood(wood), list, shownCardImage(e.currentTarget.closest('[data-item]')))
    setOk(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOk(false), MOTION.addedReset)
  }

  return (
    <button {...rest} type="button" className={`${className}${ok ? ' done' : ''}`} onClick={onClick}>
      {ok ? (
        <>
          <Icon name="check" />
          Ajouté
        </>
      ) : (
        children
      )}
    </button>
  )
}
