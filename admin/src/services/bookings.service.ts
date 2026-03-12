// ==========================================
// DEYAR Admin — Bookings API Service
// ==========================================

import apiClient from "./api-client";
import { ApiResponse, Booking } from "../types";

export const bookingsService = {
  list: (params?: Record<string, unknown>) =>
    apiClient.get<ApiResponse<Booking[]>>("/admin/bookings", { params }),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Booking>>(`/admin/bookings/${id}`),

  updateStatus: (id: string, status: string, adminNotes?: string) =>
    apiClient.put<ApiResponse<Booking>>(`/admin/bookings/${id}/status`, {
      status,
      adminNotes,
    }),
};
