export type Placeholder = {
  id: string
  type: 'photo' | 'text'
  x: number
  y: number
  width: number
  height: number
}

export type PageTemplate = {
  id: string
  name: string
  thumbnail?: string
  pages: { placeholders: Placeholder[] }[]
}

export type GiftItem = { id: string; name: string; price: number; image?: string }

export type Order = {
  id: string
  createdAt: string
  customerName?: string
  phone?: string
  address?: string
  pagesCount: number
  gifts: { id: string; name: string; price: number }[]
  total: number
}
