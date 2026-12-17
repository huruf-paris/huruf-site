'use client'

import { CartLines, CartSummary } from '@/components/CartContents'
import { useCart } from '@/context/CartContext'

export default function PanierPage() {
  const { itemCount, hydrated } = useCart()
  return (
    <div className="wrap page cart-page">
      <div className="page-head">
        <h1>Votre panier</h1>
      </div>
      {hydrated && (
        <>
          <CartLines big />
          {itemCount > 0 && (
            <div className="sum">
              <CartSummary />
            </div>
          )}
        </>
      )}
    </div>
  )
}
