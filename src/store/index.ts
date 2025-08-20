import { create, type UseBoundStore, type StoreApi } from 'zustand'
import { devtools } from 'zustand/middleware'
import { persist, createJSONStorage } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

import type { AppStore } from './types'
import type { StateCreator } from 'zustand'
import type { StoreMiddlewares } from './types'

import { createBooksSlice } from './slices/booksSlice'
import { createCartSlice } from './slices/cartSlice'
import { createFavoritesSlice } from './slices/favoritesSlice'
import { createUiSlice } from './slices/uiSlice'

// ВАЖНО: типизируем rootCreator полноценно под весь стек мидлваров
const rootCreator: StateCreator<AppStore, StoreMiddlewares> = (set, get, api) => ({
  ...createBooksSlice(set, get, api),
  ...createCartSlice(set, get, api),
  ...createFavoritesSlice(set, get, api),
  ...createUiSlice(set, get, api),
})

export const useAppStore: UseBoundStore<StoreApi<AppStore>> = create(
  devtools(
    persist(
      // передаём уже готовый rootCreator
      immer(rootCreator),
      {
        name: 'bookshelf-storage',
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          cartItems: state.cartItems,
          favoriteIds: state.favoriteIds,
          compactMode: state.compactMode,
          showOnlyFavorites: state.showOnlyFavorites,
        }),
      },
    ),
    { name: 'app' },
  ),
)
