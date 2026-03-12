// ==========================================
// DEYAR Admin — Analytics API Service
// ==========================================

import apiClient from "./api-client";
import {
  ApiResponse,
  AnalyticsOverview,
  BookingTrend,
  PopularProperty,
  UserGrowth,
} from "../types";

export const analyticsService = {
  getOverview: () =>
    apiClient.get<ApiResponse<AnalyticsOverview>>("/admin/analytics/overview"),

  getBookingTrends: (params?: { days?: number }) =>
    apiClient.get<ApiResponse<BookingTrend[]>>("/admin/analytics/bookings", {
      params,
    }),

  getPopularProperties: () =>
    apiClient.get<ApiResponse<PopularProperty[]>>(
      "/admin/analytics/properties",
    ),

  getUserGrowth: () =>
    apiClient.get<ApiResponse<UserGrowth[]>>("/admin/analytics/users"),
};
