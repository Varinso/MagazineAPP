import React from 'react'
import { GiftItem } from '../types'

export default function GiftCard({ g, onAdd }: { g: GiftItem; onAdd: (id: string) => void }) {
  return (
    <div className="border rounded p-3 glass flex items-center gap-3">
      <img src={g.image} alt={g.name} className="w-20 h-20 object-cover rounded" />
      <div className="flex-1">
        <div className="font-semibold">{g.name}</div>
        <div className="text-sm">{g.price} BDT</div>
      </div>
      <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={() => onAdd(g.id)}>Add</button>
    </div>
  )
}
