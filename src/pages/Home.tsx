import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="grid gap-6">
      <div className="p-6 glass">
        <h1 className="text-3xl font-bold">Create a customizable magazine gift</h1>
        <p className="mt-2">Choose a template, add photos, edit text, and add gift items.</p>
        <div className="mt-4">
          <Link to="/templates" className="px-4 py-2 bg-blue-600 text-white rounded">Browse Templates</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 glass">Feature 1: Drag & drop designer</div>
        <div className="p-4 glass">Feature 2: Add gift items</div>
        <div className="p-4 glass">Feature 3: Export orders</div>
      </div>
    </div>
  )
}
