import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-white/80 text-sm py-4 mt-8">
      <div className="container mx-auto text-center">© {new Date().getFullYear()} Magazine App</div>
    </footer>
  )
}
