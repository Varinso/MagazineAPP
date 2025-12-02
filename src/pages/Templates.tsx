import React from 'react'
import useStore from '../useStore'
import TemplateCard from '../components/TemplateCard'
import { useNavigate } from 'react-router-dom'

export default function Templates() {
  const templates = useStore((s) => s.templates)
  const navigate = useNavigate()

  function onSelect(id: string) {
    // set selected template
    const store = useStore.getState()
    store.cart.selectedTemplateId = id
    // navigate to design
    navigate('/design')
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {templates.map((t) => (
        <TemplateCard key={t.id} t={t} onSelect={onSelect} />
      ))}
    </div>
  )
}
