'use client'

import { useEffect, useRef, useState } from 'react'
import Icon from '../Icon'
import { useUI } from '../UIProvider'
import { MOTION, reducedMotion } from '@/lib/motion'

interface Props extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  onAdd: () => void
  /** Tout est déjà au panier : le bouton l'ouvre, sans rien ajouter */
  there?: boolean
}

/**
 * Le bouton d'achat d'une fiche. Après l'ajout, le panier s'ouvre : on y voit la remise, et le bouton
 * « Commander ». Il reste le même bouton quand l'ajout le fait passer à « Dans votre panier » : c'est lui
 * qui porte le minuteur de l'ouverture.
 */
export default function CartButton({ onAdd, there = false, children, className = 'btn block', ...rest }: Props) {
  const { openCart } = useUI()
  const [ok, setOk] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const onClick = () => {
    if (there) return openCart()
    onAdd()
    setOk(true)
    timers.current.forEach(clearTimeout)
    timers.current = [setTimeout(openCart, reducedMotion() ? 0 : MOTION.openCart), setTimeout(() => setOk(false), MOTION.addedReset)]
  }

  return (
    <button {...rest} type="button" className={`${className}${there ? ' ghost' : ok ? ' done' : ''}`} onClick={onClick}>
      {ok && !there ? (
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
