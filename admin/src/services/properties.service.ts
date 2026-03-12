// ==========================================
// DEYAR Admin — Properties API Service
// ==========================================

import apiClient from "./api-client";
import { ApiResponse, Property, Unit } from "../types";

export const propertiesService = {
  list: (params?: Record<string, unknown>) =>
    apiClient.get<ApiResponse<Property[]>>("/admin/properties", { params }),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Property>>(`/admin/properties/${id}`),

  create: (data: Partial<Property>) =>
    apiClient.post<ApiResponse<Property>>("/admin/properties", data),

  update: (id: string, data: Partial<Property>) =>
    apiClient.put<ApiResponse<Property>>(`/admin/properties/${id}`, data),

  delete: (id: string) => apiClient.delete(`/admin/properties/${id}`),

  uploadImages: (id: string, formData: FormData) =>
    apiClient.post(`/admin/properties/${id}/images`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  deleteImage: (propertyId: string, imageId: string) =>
    apiClient.delete(`/admin/properties/${propertyId}/images/${imageId}`),

  // Units
  addUnit: (propertyId: string, data: Partial<Unit>) =>
    apiClient.post<ApiResponse<Unit>>(
      `/admin/properties/${propertyId}/units`,
      data,
    ),

  updateUnit: (unitId: string, data: Partial<Unit>) =>
    apiClient.put<ApiResponse<Unit>>(`/admin/units/${unitId}`, data),

  deleteUnit: (unitId: string) => apiClient.delete(`/admin/units/${unitId}`),

  uploadUnitImages: (unitId: string, formData: FormData) =>
    apiClient.post(`/admin/units/${unitId}/images`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};
