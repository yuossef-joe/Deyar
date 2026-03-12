// ==========================================
// DEYAR — Favorites Store (Zustand)
// ==========================================

import { create } from "zustand";

interface FavoritesState {
  favoriteIds: Set<string>;
  setFavorites: (ids: string[]) => void;
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteIds: new Set<string>(),

  setFavorites: (ids) => set({ favoriteIds: new Set(ids) }),

  addFavorite: (id) =>
    set((state) => {
      const newSet = new Set(state.favoriteIds);
      newSet.add(id);
      return { favoriteIds: newSet };
    }),

  removeFavorite: (id) =>
    set((state) => {
      const newSet = new Set(state.favoriteIds);
      newSet.delete(id);
      return { favoriteIds: newSet };
    }),

  isFavorite: (id) => get().favoriteIds.has(id),
}));
