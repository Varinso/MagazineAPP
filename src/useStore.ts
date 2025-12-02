import create from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { PageTemplate, GiftItem, Order } from './types'
import { nanoid } from 'nanoid'

type State = {
  templates: PageTemplate[]
  gifts: GiftItem[]
  cart: { pagesCount: number; selectedTemplateId?: string; gifts: string[] }
  orders: Order[]
  addOrder: (o: Omit<Order, 'id' | 'createdAt'>) => void
  clearOrders: () => void
}

export const useStore = create<State>()(
  devtools(
    persist(
      (set, get) => ({
        templates: [
          {
            id: 't1',
            name: 'Classic Collage',
            thumbnail: 'https://picsum.photos/seed/t1/400/300',
            pages: [
              { placeholders: [{ id: 'p1', type: 'photo', x: 40, y: 40, width: 420, height: 300 }] },
            ],
          },
          {
            id: 't2',
            name: 'Minimal Story',
            thumbnail: 'https://picsum.photos/seed/t2/400/300',
            pages: [
              { placeholders: [{ id: 'p2', type: 'photo', x: 60, y: 60, width: 360, height: 420 }] },
            ],
          },
        ],
        gifts: [
          { id: 'g1', name: 'Chocolate Box', price: 500, image: 'https://picsum.photos/seed/g1/200/200' },
          { id: 'g2', name: 'Roses Bouquet', price: 800, image: 'https://picsum.photos/seed/g2/200/200' },
          { id: 'g3', name: 'Perfume', price: 1500, image: 'https://picsum.photos/seed/g3/200/200' },
          { id: 'g4', name: 'Handwritten Note', price: 150, image: 'https://picsum.photos/seed/g4/200/200' },
        ],
        cart: { pagesCount: 4, selectedTemplateId: 't1', gifts: [] },
        orders: [],
        addOrder: (o) => {
          const order = {
            id: nanoid(),
            createdAt: new Date().toISOString(),
            ...o,
          }
          set((s) => ({ orders: [order, ...s.orders] }))
        },
        clearOrders: () => set({ orders: [] }),
      }),
      { name: 'magazine-storage' }
    )
  )
)

export default useStore
