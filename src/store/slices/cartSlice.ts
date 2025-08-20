import type { StateCreator } from 'zustand'
import type { Book } from '../../services/booksApi'
import type { AppStore, StoreMiddlewares } from '../types'

export type CartItem = {
  id: string
  title: string
  price: number
  qty: number
  coverUrl?: string
}

export type CartSlice = {
  cartItems: Record<string, CartItem>
  addToCart: (book: Book) => void
  removeFromCart: (bookId: string) => void
  changeQty: (bookId: string, qty: number) => void
  clearCart: () => void
  cartTotalCount: () => number
  cartTotalPrice: () => number
}

export const createCartSlice: StateCreator<AppStore, StoreMiddlewares, [], CartSlice> = (
  set,
  get,
) => ({
  cartItems: {},
  addToCart: (book) =>
    set(
      (state) => {
        const existing = state.cartItems[book.id]
        if (existing) {
          existing.qty += 1
        } else {
          state.cartItems[book.id] = {
            id: book.id,
            title: book.title,
            price: book.price,
            qty: 1,
            coverUrl: book.coverUrl,
          }
        }
      },
      false,
      'cart/add',
    ),
  removeFromCart: (bookId) =>
    set(
      (state) => {
        delete state.cartItems[bookId]
      },
      false,
      'cart/remove',
    ),
  changeQty: (bookId, qty) =>
    set(
      (state) => {
        if (qty <= 0) {
          delete state.cartItems[bookId]
        } else if (state.cartItems[bookId]) {
          state.cartItems[bookId].qty = qty
        }
      },
      false,
      'cart/changeQty',
    ),
  clearCart: () =>
    set(
      (state) => {
        state.cartItems = {}
      },
      false,
      'cart/clear',
    ),
  cartTotalCount: () => {
    const items = Object.values(get().cartItems)
    return items.reduce((sum, it) => sum + it.qty, 0)
  },
  cartTotalPrice: () => {
    const items = Object.values(get().cartItems)
    return items.reduce((sum, it) => sum + it.price * it.qty, 0)
  },
})
