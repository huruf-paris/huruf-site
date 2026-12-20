'use client'

import Price from '../Price'
import { useNow } from '../NowProvider'
import { lowestPrice } from '@/data/products'
import { priceNow } from '@/lib/aov'

/** « dès 31,49 € au lieu de 34,99 € », au prix du moment */
export default function FromPrice() {
  const { now } = useNow()
  const { now: price, was } = priceNow(lowestPrice(now), now)
  return <Price now={price} was={was} />
}
