// ==========================================
// DEYAR — Search/Filter Store (Zustand)
// ==========================================

import { create } from "zustand";
import { PropertySearchParams } from "@/types";

interface SearchState {
  filters: PropertySearchParams;
  isFilterOpen: boolean;
  setFilters: (filters: Partial<PropertySearchParams>) => void;
  resetFilters: () => void;
  toggleFilter: () => void;
}

const defaultFilters: PropertySearchParams = {
  page: 1,
  limit: 20,
  sort: "newest",
  order: "desc",
};

export const useSearchStore = create<SearchState>((set) => ({
  filters: defaultFilters,
  isFilterOpen: false,

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters, page: 1 },
    })),

  resetFilters: () => set({ filters: defaultFilters }),

  toggleFilter: () => set((state) => ({ isFilterOpen: !state.isFilterOpen })),
}));
