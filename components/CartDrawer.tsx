'use client'

import Icon from './Icon'
import { CartLines, CartSummary } from './CartContents'
import { useCart } from '@/context/CartContext'

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { itemCount } = useCart()
  return (
    <aside className={`drawer right${open ? ' on' : ''}`} id="cart" aria-label="Panier" aria-hidden={!open}>
      <div className="d-head">
        <h2>Votre panier</h2>
        <button className="icon-btn" type="button" data-close aria-label="Fermer le panier" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
      <div className="d-body" id="cartBody">
        <CartLines onNavigate={onClose} />
      </div>
      {itemCount > 0 && (
        <div className="d-foot" id="cartFoot">
          <CartSummary onNavigate={onClose} />
        </div>
      )}
    </aside>
  )
}
