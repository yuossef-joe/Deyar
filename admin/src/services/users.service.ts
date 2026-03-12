// ==========================================
// DEYAR Admin — Users API Service
// ==========================================

import apiClient from "./api-client";
import { ApiResponse, User } from "../types";

export const usersService = {
  list: (params?: Record<string, unknown>) =>
    apiClient.get<ApiResponse<User[]>>("/admin/users", { params }),

  getById: (id: string) =>
    apiClient.get<ApiResponse<User>>(`/admin/users/${id}`),

  updateStatus: (id: string, status: string) =>
    apiClient.put<ApiResponse<User>>(`/admin/users/${id}/status`, { status }),

  delete: (id: string) => apiClient.delete(`/admin/users/${id}`),
};
