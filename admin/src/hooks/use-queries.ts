// ==========================================
// DEYAR Admin — React Query Hooks
// ==========================================

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { usersService } from "../services/users.service";
import { propertiesService } from "../services/properties.service";
import { bookingsService } from "../services/bookings.service";
import { developersService } from "../services/developers.service";
import { pagesService } from "../services/pages.service";
import { analyticsService } from "../services/analytics.service";

// ─── Users ──────────────────────────────────────────
export function useUsers(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["admin-users", params],
    queryFn: () => usersService.list(params),
    select: (res) => res.data,
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: ["admin-user", id],
    queryFn: () => usersService.getById(id),
    select: (res) => res.data.data,
    enabled: !!id,
  });
}

export function useUpdateUserStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      usersService.updateStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-users"] }),
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => usersService.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-users"] }),
  });
}

// ─── Properties ─────────────────────────────────────
export function useProperties(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["admin-properties", params],
    queryFn: () => propertiesService.list(params),
    select: (res) => res.data,
  });
}

export function useProperty(id: string) {
  return useQuery({
    queryKey: ["admin-property", id],
    queryFn: () => propertiesService.getById(id),
    select: (res) => res.data.data,
    enabled: !!id,
  });
}

export function useCreateProperty() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => propertiesService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-properties"] }),
  });
}

export function useUpdateProperty() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      propertiesService.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-properties"] }),
  });
}

export function useDeleteProperty() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => propertiesService.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-properties"] }),
  });
}

// ─── Property Units ─────────────────────────────────
export function usePropertyUnits(propertyId: string) {
  return useQuery({
    queryKey: ["admin-property-units", propertyId],
    queryFn: () => propertiesService.getUnits(propertyId),
    select: (res) => res.data.data,
    enabled: !!propertyId,
  });
}

export function useCreateUnit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ propertyId, data }: { propertyId: string; data: any }) =>
      propertiesService.createUnit(propertyId, data),
    onSuccess: (_d, vars) =>
      qc.invalidateQueries({
        queryKey: ["admin-property-units", vars.propertyId],
      }),
  });
}

export function useUpdateUnit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      propertyId,
      unitId,
      data,
    }: {
      propertyId: string;
      unitId: string;
      data: any;
    }) => propertiesService.updateUnit(propertyId, unitId, data),
    onSuccess: (_d, vars) =>
      qc.invalidateQueries({
        queryKey: ["admin-property-units", vars.propertyId],
      }),
  });
}

export function useDeleteUnit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      propertyId,
      unitId,
    }: {
      propertyId: string;
      unitId: string;
    }) => propertiesService.deleteUnit(propertyId, unitId),
    onSuccess: (_d, vars) =>
      qc.invalidateQueries({
        queryKey: ["admin-property-units", vars.propertyId],
      }),
  });
}

// ─── Bookings ───────────────────────────────────────
export function useBookings(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["admin-bookings", params],
    queryFn: () => bookingsService.list(params),
    select: (res) => res.data,
  });
}

export function useBooking(id: string) {
  return useQuery({
    queryKey: ["admin-booking", id],
    queryFn: () => bookingsService.getById(id),
    select: (res) => res.data.data,
    enabled: !!id,
  });
}

export function useUpdateBookingStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
      rejectionReason,
    }: {
      id: string;
      status: string;
      rejectionReason?: string;
    }) => bookingsService.updateStatus(id, status, rejectionReason),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-bookings"] }),
  });
}

// ─── Developers ─────────────────────────────────────
export function useDevelopers(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["admin-developers", params],
    queryFn: () => developersService.list(params),
    select: (res) => res.data,
  });
}

export function useDeveloper(id: string) {
  return useQuery({
    queryKey: ["admin-developer", id],
    queryFn: () => developersService.getById(id),
    select: (res) => res.data.data,
    enabled: !!id,
  });
}

export function useCreateDeveloper() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => developersService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-developers"] }),
  });
}

export function useUpdateDeveloper() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      developersService.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-developers"] }),
  });
}

export function useDeleteDeveloper() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => developersService.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-developers"] }),
  });
}

// ─── Content Pages ──────────────────────────────────
export function usePages(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["admin-pages", params],
    queryFn: () => pagesService.list(params),
    select: (res) => res.data,
  });
}

export function usePage(id: string) {
  return useQuery({
    queryKey: ["admin-page", id],
    queryFn: () => pagesService.getById(id),
    select: (res) => res.data.data,
    enabled: !!id,
  });
}

export function useCreatePage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => pagesService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-pages"] }),
  });
}

export function useUpdatePage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      pagesService.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-pages"] }),
  });
}

export function useDeletePage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => pagesService.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-pages"] }),
  });
}

// ─── Analytics ──────────────────────────────────────
export function useAnalyticsOverview() {
  return useQuery({
    queryKey: ["admin-analytics-overview"],
    queryFn: () => analyticsService.getOverview(),
    select: (res) => res.data.data,
  });
}

export function useBookingTrends(period: string = "30d") {
  return useQuery({
    queryKey: ["admin-booking-trends", period],
    queryFn: () => analyticsService.getBookingTrends(period),
    select: (res) => res.data.data,
  });
}

export function usePopularProperties() {
  return useQuery({
    queryKey: ["admin-popular-properties"],
    queryFn: () => analyticsService.getPopularProperties(),
    select: (res) => res.data.data,
  });
}

export function useUserGrowth(period: string = "30d") {
  return useQuery({
    queryKey: ["admin-user-growth", period],
    queryFn: () => analyticsService.getUserGrowth(period),
    select: (res) => res.data.data,
  });
}
