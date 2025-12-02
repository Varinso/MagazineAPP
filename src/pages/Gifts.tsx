import React from 'react'
import useStore from '../useStore'
import GiftCard from '../components/GiftCard'

export default function Gifts() {
  const gifts = useStore((s) => s.gifts)
  const addToCart = (id: string) => {
    const s = useStore.getState()
    if (!s.cart.gifts.includes(id)) s.cart.gifts.push(id)
    // trigger update
    useStore.setState({ cart: { ...s.cart } })
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {gifts.map((g) => (
        <GiftCard key={g.id} g={g} onAdd={addToCart} />
      ))}
    </div>
  )
}
