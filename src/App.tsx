import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Templates from './pages/Templates'
import Design from './pages/Design'
import Gifts from './pages/Gifts'
import Checkout from './pages/Checkout'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/design" element={<Design />} />
          <Route path="/gifts" element={<Gifts />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
