import React from 'react'
import { PageTemplate } from '../types'

export default function TemplateCard({ t, onSelect }: { t: PageTemplate; onSelect: (id: string) => void }) {
  return (
    <div className="border rounded p-3 glass">
      <img src={t.thumbnail} alt={t.name} className="w-full h-40 object-cover rounded" />
      <h3 className="mt-2 font-semibold">{t.name}</h3>
      <button className="mt-2 px-3 py-1 bg-blue-600 text-white rounded" onClick={() => onSelect(t.id)}>Use template</button>
    </div>
  )
}
