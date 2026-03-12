// ==========================================
// DEYAR Admin — Developers API Service
// ==========================================

import apiClient from "./api-client";
import { ApiResponse, Developer } from "../types";

export const developersService = {
  list: (params?: Record<string, unknown>) =>
    apiClient.get<ApiResponse<Developer[]>>("/admin/developers", { params }),

  create: (data: Partial<Developer>) =>
    apiClient.post<ApiResponse<Developer>>("/admin/developers", data),

  update: (id: string, data: Partial<Developer>) =>
    apiClient.put<ApiResponse<Developer>>(`/admin/developers/${id}`, data),

  delete: (id: string) => apiClient.delete(`/admin/developers/${id}`),
};
