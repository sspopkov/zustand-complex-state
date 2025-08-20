import type { StateCreator } from 'zustand'
import type { AppStore, StoreMiddlewares } from '../types'

export type FavoritesSlice = {
  favoriteIds: string[]
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void
}

export const createFavoritesSlice: StateCreator<AppStore, StoreMiddlewares, [], FavoritesSlice> = (
  set,
  get,
) => ({
  favoriteIds: [],
  isFavorite: (id) => get().favoriteIds.includes(id),
  toggleFavorite: (id) =>
    set(
      (state) => {
        const exists = state.favoriteIds.includes(id)
        state.favoriteIds = exists
          ? state.favoriteIds.filter((x) => x !== id)
          : [...state.favoriteIds, id]
      },
      false,
      'favorites/toggle',
    ),
})
