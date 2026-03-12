// ==========================================
// DEYAR — Auth Hook
// ==========================================

"use client";

import { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { authApi } from "@/lib/api";
import { LoginRequest, RegisterRequest } from "@/types";

export function useAuth() {
  const {
    user,
    isAuthenticated,
    isLoading,
    setUser,
    setLoading,
    logout: storeLogout,
  } = useAuthStore();
  const router = useRouter();

  // Fetch current user on mount
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token && !user) {
      authApi
        .getMe()
        .then((res) => setUser(res.data.data))
        .catch(() => setUser(null));
    } else {
      setLoading(false);
    }
  }, []);

  const login = useCallback(
    async (data: LoginRequest) => {
      const res = await authApi.login(data);
      const { user: authUser, tokens } = res.data.data;
      localStorage.setItem("accessToken", tokens.accessToken);
      localStorage.setItem("refreshToken", tokens.refreshToken);
      setUser(authUser);
      return authUser;
    },
    [setUser],
  );

  const register = useCallback(
    async (data: RegisterRequest) => {
      const res = await authApi.register(data);
      const { user: authUser, tokens } = res.data.data;
      localStorage.setItem("accessToken", tokens.accessToken);
      localStorage.setItem("refreshToken", tokens.refreshToken);
      setUser(authUser);
      return authUser;
    },
    [setUser],
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignore errors during logout
    }
    storeLogout();
    router.push("/login");
  }, [storeLogout, router]);

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
  };
}
