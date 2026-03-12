// ==========================================
// DEYAR Admin — Auth Hook
// ==========================================

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminAuthStore } from "../stores/auth-store";
import { authService } from "../services/auth.service";

export function useAdminAuth() {
  const { user, isAuthenticated, isLoading, setUser, setLoading, logout } =
    useAdminAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("admin_accessToken");
    if (token && !user) {
      fetchCurrentUser();
    } else if (!token) {
      setLoading(false);
    }
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const res = await authService.getMe();
      setUser(res.data.data);
    } catch {
      logout();
    }
  };

  const handleLogin = async (email: string, password: string) => {
    const res = await authService.login({ email, password });
    const { user: u, tokens } = res.data.data;
    localStorage.setItem("admin_accessToken", tokens.accessToken);
    localStorage.setItem("admin_refreshToken", tokens.refreshToken);
    setUser(u);
    navigate("/");
  };

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch {
      // ignore
    }
    logout();
    navigate("/login");
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login: handleLogin,
    logout: handleLogout,
  };
}
