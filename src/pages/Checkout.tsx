import React, { useState } from 'react'
import useStore from '../useStore'
import { Order } from '../types'

function downloadCSV(text: string, filename = 'orders.csv') {
  const blob = new Blob([text], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function ordersToCSV(orders: Order[]) {
  if (!orders.length) return ''
  const header = Object.keys(orders[0]).join(',')
  const rows = orders.map((o) =>
    [o.id, o.createdAt, o.customerName || '', o.phone || '', `"${o.address || ''}"`, o.pagesCount, JSON.stringify(o.gifts), o.total].join(',')
  )
  return [header, ...rows].join('\n')
}

export default function Checkout() {
  const cart = useStore((s) => s.cart)
  const gifts = useStore((s) => s.gifts.filter((g) => cart.gifts.includes(g.id)))
  const addOrder = useStore((s) => s.addOrder)
  const orders = useStore((s) => s.orders)
  const clearOrders = useStore((s) => s.clearOrders)

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')

  const pagesPrice = (cart.pagesCount || 0) * 50
  const giftsPrice = gifts.reduce((a, b) => a + b.price, 0)
  const total = pagesPrice + giftsPrice

  function confirm() {
    addOrder({ customerName: name, phone, address, pagesCount: cart.pagesCount, gifts: gifts.map((g) => ({ id: g.id, name: g.name, price: g.price })), total })
    alert('Order saved locally')
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="p-4 border rounded glass">
        <h3 className="font-semibold">Delivery details</h3>
        <label className="block mt-2">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="border rounded p-1 w-full" />
        <label className="block mt-2">Phone</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} className="border rounded p-1 w-full" />
        <label className="block mt-2">Address</label>
        <textarea value={address} onChange={(e) => setAddress(e.target.value)} className="border rounded p-1 w-full" />

        <div className="mt-4">
          <button onClick={confirm} className="px-4 py-2 bg-blue-600 text-white rounded">Confirm Order</button>
        </div>
      </div>

      <div className="p-4 border rounded glass">
        <h3 className="font-semibold">Summary</h3>
        <div className="mt-2">Pages: {cart.pagesCount} × 50 = {pagesPrice} BDT</div>
        <div>Gifts: {giftsPrice} BDT</div>
        <div className="font-bold mt-2">Total: {total} BDT</div>

        <div className="mt-4">
          <h4 className="font-semibold">Saved Orders ({orders.length})</h4>
          <div className="flex gap-2 mt-2">
            <button onClick={() => {
              const csv = ordersToCSV(orders)
              if (!csv) return alert('No orders')
              downloadCSV(csv)
            }} className="px-3 py-1 bg-green-600 text-white rounded">Export CSV</button>
            <button onClick={() => clearOrders()} className="px-3 py-1 bg-red-500 text-white rounded">Clear Orders</button>
          </div>
          <ul className="mt-3 space-y-2">
            {orders.map((o) => (
              <li key={o.id} className="p-2 border rounded">
                <div className="text-sm">{o.createdAt}</div>
                <div className="font-semibold">{o.customerName} — {o.total} BDT</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
