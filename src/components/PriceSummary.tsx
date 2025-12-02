import React from 'react'
import useStore from '../useStore'

export default function PriceSummary() {
  const cart = useStore((s) => s.cart)
  const gifts = useStore((s) => s.gifts.filter((g) => cart.gifts.includes(g.id)))
  const pagesPrice = (cart.pagesCount || 0) * 50
  const giftsPrice = gifts.reduce((a, b) => a + b.price, 0)
  const total = pagesPrice + giftsPrice

  return (
    <div className="p-4 border rounded glass">
      <div>Pages: {cart.pagesCount} × 50 = {pagesPrice} BDT</div>
      <div>Gifts: {giftsPrice} BDT</div>
      <div className="font-bold mt-2">Total: {total} BDT</div>
    </div>
  )
}
