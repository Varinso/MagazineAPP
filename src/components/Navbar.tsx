import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">Magazine</Link>
        <div className="space-x-4">
          <Link to="/templates" className="hover:underline">Templates</Link>
          <Link to="/design" className="hover:underline">Designer</Link>
          <Link to="/gifts" className="hover:underline">Gifts</Link>
          <Link to="/checkout" className="hover:underline">Checkout</Link>
        </div>
      </div>
    </nav>
  )
}
