// ==========================================
// DEYAR — Core TypeScript Type Definitions
// ==========================================

// --- User Types ---
export type UserRole = "customer" | "admin" | "super_admin";
export type UserStatus = "active" | "suspended" | "deleted";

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

// --- Developer Types ---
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
  properties?: Property[];
}

// --- Location Types ---
export interface Location {
  id: string;
  city: string;
  cityAr?: string;
  district?: string;
  districtAr?: string;
  region?: string;
  latitude?: number;
  longitude?: number;
  createdAt: string;
}

// --- Property Types ---
export type PropertyType = "residential" | "commercial" | "mixed";
export type PropertyStatus = "draft" | "published" | "archived";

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
  images?: PropertyImage[];
  units?: Unit[];
}

// --- Unit Types ---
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
  paymentPlan?: PaymentPlan;
  createdAt: string;
  updatedAt: string;
  images?: UnitImage[];
  property?: Property;
}

export interface PaymentPlan {
  downPayment?: number;
  monthlyInstallment?: number;
  numberOfInstallments?: number;
  details?: string;
}

// --- Image Types ---
export interface PropertyImage {
  id: string;
  propertyId: string;
  imageUrl: string;
  altText?: string;
  isCover: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface UnitImage {
  id: string;
  unitId: string;
  imageUrl: string;
  altText?: string;
  sortOrder: number;
  createdAt: string;
}

// --- Booking Types ---
export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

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
}

// --- Favorite Types ---
export interface Favorite {
  id: string;
  userId: string;
  propertyId: string;
  createdAt: string;
  property?: Property;
}

// --- Notification Types ---
export type NotificationType = "booking" | "system" | "promotion";

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

// --- Content Page Types ---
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

// --- API Response Types ---
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: PaginationMeta;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// --- Auth Types ---
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

// --- Search & Filter Types ---
export interface PropertySearchParams {
  page?: number;
  limit?: number;
  type?: PropertyType;
  city?: string;
  district?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  minArea?: number;
  maxArea?: number;
  developer?: string;
  unitType?: UnitType;
  sort?: string;
  order?: "asc" | "desc";
  q?: string;
}

// --- Booking Request ---
export interface CreateBookingRequest {
  unitId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
}
