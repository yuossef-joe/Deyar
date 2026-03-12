// ==========================================
// DEYAR Admin — Content Pages API Service
// ==========================================

import apiClient from "./api-client";
import { ApiResponse, ContentPage } from "../types";

export const pagesService = {
  list: () => apiClient.get<ApiResponse<ContentPage[]>>("/admin/pages"),

  create: (data: Partial<ContentPage>) =>
    apiClient.post<ApiResponse<ContentPage>>("/admin/pages", data),

  update: (id: string, data: Partial<ContentPage>) =>
    apiClient.put<ApiResponse<ContentPage>>(`/admin/pages/${id}`, data),

  delete: (id: string) => apiClient.delete(`/admin/pages/${id}`),
};
