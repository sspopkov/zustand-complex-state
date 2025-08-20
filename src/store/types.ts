import type { StateCreator } from 'zustand'

export type StoreMiddlewares = [
  ['zustand/devtools', unknown],
  ['zustand/persist', unknown],
  ['zustand/immer', never],
]

export type SliceCreator<TState, TSlice> = StateCreator<TState, StoreMiddlewares, [], TSlice>

export type AppStore = import('./slices/booksSlice').BooksSlice &
  import('./slices/cartSlice').CartSlice &
  import('./slices/favoritesSlice').FavoritesSlice &
  import('./slices/uiSlice').UiSlice
