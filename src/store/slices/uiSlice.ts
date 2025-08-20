import type { StateCreator } from 'zustand'
import type { AppStore, StoreMiddlewares } from '../types'

export type UiSlice = {
  compactMode: boolean
  showOnlyFavorites: boolean
  toggleCompactMode: () => void
  toggleShowOnlyFavorites: () => void
}

export const createUiSlice: StateCreator<AppStore, StoreMiddlewares, [], UiSlice> = (set) => ({
  compactMode: false,
  showOnlyFavorites: false,
  toggleCompactMode: () =>
    set(
      (state) => {
        state.compactMode = !state.compactMode
      },
      false,
      'ui/toggleCompactMode',
    ),
  toggleShowOnlyFavorites: () =>
    set(
      (state) => {
        state.showOnlyFavorites = !state.showOnlyFavorites
      },
      false,
      'ui/toggleShowOnlyFavorites',
    ),
})
