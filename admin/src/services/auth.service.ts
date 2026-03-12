// ==========================================
// DEYAR Admin — Auth API Service
// ==========================================

import apiClient from "./api-client";
import { ApiResponse, User } from "../types";

interface LoginResponse {
  user: User;
  tokens: { accessToken: string; refreshToken: string };
}

export const authService = {
  login: (email: string, password: string) =>
    apiClient.post<ApiResponse<LoginResponse>>("/auth/login", {
      email,
      password,
    }),

  logout: () => apiClient.post("/auth/logout"),

  getMe: () => apiClient.get<ApiResponse<User>>("/auth/me"),
};
