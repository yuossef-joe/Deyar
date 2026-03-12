// ==========================================
// DEYAR Admin — Auth Store (Zustand)
// ==========================================

import { create } from "zustand";
import { User } from "../types";

interface AdminAuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAdminAuthStore = create<AdminAuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) =>
    set({
      user,
      isAuthenticated:
        !!user && (user.role === "admin" || user.role === "super_admin"),
      isLoading: false,
    }),

  setLoading: (isLoading) => set({ isLoading }),

  logout: () => {
    localStorage.removeItem("admin_accessToken");
    localStorage.removeItem("admin_refreshToken");
    set({ user: null, isAuthenticated: false, isLoading: false });
  },
}));
