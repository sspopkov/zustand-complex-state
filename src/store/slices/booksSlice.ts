import type { StateCreator } from 'zustand'
import type { Book } from '../../services/booksApi'
import { searchBooks } from '../../services/booksApi'
import type { AppStore, StoreMiddlewares } from '../types'

export type BooksSlice = {
  books: Book[]
  status: 'idle' | 'loading' | 'error'
  error?: string
  query: string
  setQuery: (q: string) => void
  fetchBooks: () => Promise<void>
  clearBooks: () => void
}

// Изменяем сигнатуру StateCreator для работы с immer middleware
export const createBooksSlice: StateCreator<AppStore, StoreMiddlewares, [], BooksSlice> = (
  set,
  get,
) => ({
  books: [],
  status: 'idle',
  error: undefined,
  query: '',
  setQuery: (q) =>
    set(
      (state) => {
        state.query = q
      },
      false,
      'books/setQuery',
    ),
  fetchBooks: async () => {
    const q = get().query
    if (!q.trim()) {
      set(
        (state) => {
          state.books = []
          state.status = 'idle'
          state.error = undefined
        },
        false,
        'books/emptyQuery',
      )
      return
    }

    set(
      (state) => {
        state.status = 'loading'
        state.error = undefined
      },
      false,
      'books/fetch/pending',
    )

    try {
      const books = await searchBooks(q)
      set(
        (state) => {
          state.books = books
          state.status = 'idle'
        },
        false,
        'books/fetch/success',
      )
    } catch (e: any) {
      set(
        (state) => {
          state.status = 'error'
          state.error = e?.message || 'Unknown error'
        },
        false,
        'books/fetch/error',
      )
    }
  },
  clearBooks: () =>
    set(
      (state) => {
        state.books = []
        state.status = 'idle'
        state.error = undefined
      },
      false,
      'books/clear',
    ),
})
