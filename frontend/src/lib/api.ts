// ==========================================
// DEYAR — API Service Functions
// ==========================================

import apiClient from "./api-client";
import {
  ApiResponse,
  AuthResponse,
  Booking,
  ContentPage,
  CreateBookingRequest,
  Developer,
  Favorite,
  Location,
  LoginRequest,
  Notification,
  Property,
  PropertySearchParams,
  RegisterRequest,
  Unit,
  User,
} from "@/types";

// =====================
// Auth API
// =====================
export const authApi = {
  login: (data: LoginRequest) =>
    apiClient.post<ApiResponse<AuthResponse>>("/auth/login", data),

  register: (data: RegisterRequest) =>
    apiClient.post<ApiResponse<AuthResponse>>("/auth/register", data),

  logout: () => apiClient.post("/auth/logout"),

  refreshToken: (refreshToken: string) =>
    apiClient.post<ApiResponse<{ accessToken: string }>>(
      "/auth/refresh-token",
      { refreshToken },
    ),

  forgotPassword: (email: string) =>
    apiClient.post("/auth/forgot-password", { email }),

  resetPassword: (token: string, password: string) =>
    apiClient.post("/auth/reset-password", { token, password }),

  verifyEmail: (token: string) => apiClient.get(`/auth/verify-email/${token}`),

  getMe: () => apiClient.get<ApiResponse<User>>("/auth/me"),

  updateMe: (data: Partial<User>) =>
    apiClient.put<ApiResponse<User>>("/auth/me", data),

  changePassword: (currentPassword: string, newPassword: string) =>
    apiClient.put("/auth/me/password", { currentPassword, newPassword }),

  uploadAvatar: (formData: FormData) =>
    apiClient.put("/auth/me/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};

// =====================
// Properties API
// =====================
export const propertiesApi = {
  list: (params?: PropertySearchParams) =>
    apiClient.get<ApiResponse<Property[]>>("/properties", { params }),

  getFeatured: () =>
    apiClient.get<ApiResponse<Property[]>>("/properties/featured"),

  getBySlug: (slug: string) =>
    apiClient.get<ApiResponse<Property>>(`/properties/${slug}`),

  getUnits: (propertyId: string) =>
    apiClient.get<ApiResponse<Unit[]>>(`/properties/${propertyId}/units`),

  getUnit: (unitId: string) =>
    apiClient.get<ApiResponse<Unit>>(`/units/${unitId}`),

  search: (params: PropertySearchParams) =>
    apiClient.get<ApiResponse<Property[]>>("/search", { params }),
};

// =====================
// Developers API
// =====================
export const developersApi = {
  list: () => apiClient.get<ApiResponse<Developer[]>>("/developers"),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Developer>>(`/developers/${id}`),
};

// =====================
// Locations API
// =====================
export const locationsApi = {
  list: () => apiClient.get<ApiResponse<Location[]>>("/locations"),
};

// =====================
// Bookings API
// =====================
export const bookingsApi = {
  create: (data: CreateBookingRequest) =>
    apiClient.post<ApiResponse<Booking>>("/bookings", data),

  list: () => apiClient.get<ApiResponse<Booking[]>>("/bookings"),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Booking>>(`/bookings/${id}`),

  cancel: (id: string) =>
    apiClient.put<ApiResponse<Booking>>(`/bookings/${id}/cancel`),
};

// =====================
// Favorites API
// =====================
export const favoritesApi = {
  list: () => apiClient.get<ApiResponse<Favorite[]>>("/favorites"),

  add: (propertyId: string) => apiClient.post(`/favorites/${propertyId}`),

  remove: (propertyId: string) => apiClient.delete(`/favorites/${propertyId}`),
};

// =====================
// Notifications API
// =====================
export const notificationsApi = {
  list: () => apiClient.get<ApiResponse<Notification[]>>("/notifications"),

  markAsRead: (id: string) => apiClient.put(`/notifications/${id}/read`),

  markAllRead: () => apiClient.put("/notifications/read-all"),

  getUnreadCount: () =>
    apiClient.get<ApiResponse<{ count: number }>>(
      "/notifications/unread-count",
    ),
};

// =====================
// Content Pages API
// =====================
export const pagesApi = {
  getBySlug: (slug: string) =>
    apiClient.get<ApiResponse<ContentPage>>(`/pages/${slug}`),
};
