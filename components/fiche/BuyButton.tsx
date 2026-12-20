'use client'

import CartButton from './CartButton'
import { useChoice } from './useChoice'
import type { Option } from './options'
import type { Variant } from '../useAdd'
import { shownSlide } from '@/lib/cardImage'
import { eur } from '@/lib/format'

interface Props extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'onClick'> {
  option: Option
  /** Le premier choix : l'article de la fiche */
  first: boolean
  /** Le bois d'un tableau, ou la taille d'une affiche */
  variant: Variant
  /** D'où vient l'ajout (Google Analytics) */
  list: string
  /** Vrai : la photo de la galerie vole jusqu'au panier */
  fly?: boolean
  /** Barre du bas : le prix est écrit à côté, le bouton dit seulement « Ajouter » */
  short?: boolean
}

/** Le bouton d'achat d'une fiche, tableau ou affiche, qui tient compte de ce qui est déjà au panier. */
export default function BuyButton({ option, first, variant, list, fly = false, short = false, className = 'btn block', ...rest }: Props) {
  const choice = useChoice(option, first, variant)

  return (
    <>
      <CartButton {...rest} className={className} there={choice.done} onAdd={() => choice.take(list, fly ? shownSlide() : null)}>
        {choice.done ? (
          short ? (
            'Voir le panier'
          ) : (
            'Dans votre panier · Le voir'
          )
        ) : short ? (
          'Ajouter'
        ) : (
          <>
            {choice.label}
            {choice.was !== undefined && (
              <s>
                <span className="sr">au lieu de </span>
                {eur(choice.was)}
              </s>
            )}
          </>
        )}
      </CartButton>
      {!short && !choice.done && choice.note && <p className="ch-d">{choice.note}</p>}
    </>
  )
}
