// ==========================================
// DEYAR Admin — TypeScript Type Definitions
// ==========================================

// Re-export common types from shared definitions
export type UserRole = "customer" | "admin" | "super_admin";
export type UserStatus = "active" | "suspended" | "deleted";
export type PropertyType = "residential" | "commercial" | "mixed";
export type PropertyStatus = "draft" | "published" | "archived";
export type UnitType =
  | "apartment"
  | "villa"
  | "office"
  | "shop"
  | "studio"
  | "duplex"
  | "penthouse"
  | "townhouse";
export type UnitAvailability = "available" | "reserved" | "sold";
export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";
export type NotificationType = "booking" | "system" | "promotion";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatarUrl?: string;
  role: UserRole;
  status: UserStatus;
  emailVerified: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Developer {
  id: string;
  name: string;
  nameAr?: string;
  logoUrl?: string;
  description?: string;
  descriptionAr?: string;
  website?: string;
  contactEmail?: string;
  contactPhone?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  id: string;
  city: string;
  cityAr?: string;
  district?: string;
  districtAr?: string;
  region?: string;
  latitude?: number;
  longitude?: number;
}

export interface Property {
  id: string;
  developerId: string;
  locationId: string;
  title: string;
  titleAr?: string;
  slug: string;
  description?: string;
  descriptionAr?: string;
  propertyType: PropertyType;
  status: PropertyStatus;
  minPrice?: number;
  maxPrice?: number;
  currency: string;
  coverImageUrl?: string;
  isFeatured: boolean;
  amenities?: string[];
  totalUnits?: number;
  availableUnits?: number;
  createdAt: string;
  updatedAt: string;
  developer?: Developer;
  location?: Location;
}

export interface Unit {
  id: string;
  propertyId: string;
  unitNumber: string;
  unitType: UnitType;
  bedrooms?: number;
  bathrooms?: number;
  areaSqm?: number;
  floorNumber?: number;
  price: number;
  currency: string;
  availability: UnitAvailability;
  description?: string;
  descriptionAr?: string;
  floorPlanUrl?: string;
  paymentPlan?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  bookingReference: string;
  userId: string;
  unitId: string;
  propertyId: string;
  status: BookingStatus;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  adminNotes?: string;
  confirmedAt?: string;
  cancelledAt?: string;
  cancellationReason?: string;
  createdAt: string;
  updatedAt: string;
  unit?: Unit;
  property?: Property;
  user?: User;
}

export interface ContentPage {
  id: string;
  slug: string;
  title: string;
  titleAr?: string;
  content: string;
  contentAr?: string;
  isPublished: boolean;
  updatedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entityType: string;
  entityId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  createdAt: string;
  user?: User;
}

// --- Analytics Types ---
export interface AnalyticsOverview {
  totalUsers: number;
  totalProperties: number;
  activeListings: number;
  totalBookings: number;
  pendingBookings: number;
  userGrowthPercent: number;
  bookingGrowthPercent: number;
}

export interface BookingTrend {
  date: string;
  count: number;
}

export interface PopularProperty {
  propertyId: string;
  title: string;
  bookingCount: number;
}

export interface UserGrowth {
  month: string;
  count: number;
}

// --- API Response Types ---
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
  };
}
