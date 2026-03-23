# DEYAR — Technical Specification Document (TSD)

### TL;DR

This document is the lowest-level technical reference for engineers implementing DEYAR, the Egyptian real estate discovery and booking platform. It specifies exact library versions, TypeScript interfaces, Zod validation schemas, API request/response contracts, environment variables, naming conventions, and code patterns. Audience: backend engineers, frontend engineers, and QA engineers. Version 1.0, derived from DEYAR PRD v1.0, SDD v1.0, and TRD (Prisma Edition) v1.0.

---

## Goals

### Business Goals

1. **Establish a single source of implementation truth** — eliminate ambiguity so every engineer writes code that conforms to one standard, reducing code-review churn by 50%.

2. **Accelerate onboarding** — a new developer should be able to set up the local environment, understand every contract, and ship a PR within their first day by reading this document.

3. **Guarantee API contract stability** — lock down request/response shapes so the frontend and backend teams can develop in parallel without integration surprises.

4. **Enforce security by default** — bake JWT handling, RBAC, input validation, rate limiting, and CORS rules into the spec so they are never optional.

5. **Enable automated quality gates** — define the exact CI/CD pipeline, test coverage thresholds, and acceptance criteria so every merge to `staging` or `main` is provably correct.

### User Goals

1. **Backend engineers** get copy-pasteable code patterns (Prisma singleton, controller → service → response flow, cache-aside, transactional booking) so they never have to guess the "right" way.

2. **Frontend engineers** get exact API contracts (request bodies, response shapes, error codes) and React patterns (Zustand stores, TanStack Query hooks, Axios interceptors) for both the Next.js customer site and the Vite admin dashboard.

3. **QA engineers** get a traceability matrix mapping every functional and technical requirement to a specific test type and owner, so test plans write themselves.

4. **DevOps/infrastructure** gets environment variable specs, CI/CD workflow definitions, and deployment scripts with no ambiguity.

5. **All engineers** get a naming-convention reference they can search in seconds (file names, branch names, commit messages, TypeScript types, API routes, database fields).

### Non-Goals

- **Product strategy or user research** — see PRD v1.0 for personas, market context, and feature prioritization.

- **High-level architecture diagrams or component decomposition** — see SDD v1.0 for layered architecture, component diagrams, and data-flow diagrams.

- **Infrastructure provisioning** — this document does not cover Terraform, AWS account setup, or server sizing. A separate Infrastructure Runbook will be created.

---

## User Stories

### Backend Engineer

- As a **backend engineer**, I want to see the exact Prisma singleton pattern, so that I never accidentally create multiple database connections in development.

- As a **backend engineer**, I want every Zod schema defined in one place with regex patterns for Egyptian phone numbers and password rules, so that I validate inputs identically across all endpoints.

- As a **backend engineer**, I want the booking service transaction pattern spelled out, so that I handle the AVAILABLE → RESERVED race condition correctly every time.

- As a **backend engineer**, I want environment variable names, types, and defaults listed, so that I can configure local dev in under 5 minutes.

### Frontend Engineer

- As a **frontend engineer**, I want typed API response interfaces (`ApiResponse<T>`, `PaginationMeta`, `ApiError`), so that I can build type-safe hooks without guessing backend shapes.

- As a **frontend engineer**, I want the Axios interceptor pattern for silent token refresh documented, so that I implement auth once and never touch it again.

- As a **frontend engineer**, I want the Zustand store shapes for auth and booking wizard defined, so that I wire up state management without design meetings.

- As a **frontend engineer**, I want the next-intl setup and RTL/LTR strategy specified, so that I build bilingual (Arabic/English) pages correctly from the start.

### QA Engineer

- As a **QA engineer**, I want an acceptance criteria matrix with IDs, features, criteria, validation methods, and owners, so that I can generate test cases directly from this document.

- As a **QA engineer**, I want the CI/CD pipeline defined (lint → typecheck → test → build → deploy), so that I know which quality gates exist before manual testing begins.

---

## Functional Requirements

- **Technology Stack Lockdown** (Priority: P0 — Critical)
  - **Pinned Dependencies:** Every runtime, framework, and library version is pinned to a minimum caret range across all three apps (backend, frontend, admin) to prevent version drift.

  - **Prisma ORM:** `@prisma/client ^5.10.0` is the sole data-access layer; no raw `pg` driver or Knex allowed except via `prisma.$queryRaw` for full-text search.

  - **Zod Validation:** `zod ^3.22.0` is the single validation library; no Joi, Yup, or class-validator.

- **TypeScript Interfaces & Shared Types** (Priority: P0 — Critical)
  - **API Envelope:** All responses use `ApiResponse<T>` with `success`, `data`, optional `meta` (pagination), and optional `error`.

  - **Domain Types:** User, Property, Unit, Booking, Developer, Location, Notification, AuditLog interfaces are fully defined with all fields, types, and optionality.

  - **Enum-as-Union:** TypeScript union types (`type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED'`) are used instead of TS enums; Prisma enums are the single source of truth.

- **Zod Validation Schemas** (Priority: P0 — Critical)
  - **Auth Schemas:** `registerSchema`, `loginSchema`, `forgotPasswordSchema`, `resetPasswordSchema`, `updateProfileSchema`, `changePasswordSchema` with Egyptian phone regex (`/^\+20[0-9]{10}$/`), password strength regex, and field length limits.

  - **Domain Schemas:** `createPropertySchema`, `createUnitSchema`, `createBookingSchema`, `updateBookingStatusSchema`, `createDeveloperSchema`, `propertyQuerySchema` with coerced numeric query params.

- **API Request/Response Contracts** (Priority: P0 — Critical)
  - **Auth Endpoints:** Register (201/409/400), Login (200 + httpOnly cookie/401), Refresh Token, Forgot/Reset Password.

  - **Property Endpoints:** List with filters + pagination, Detail by slug with includes, Search with full-text.

  - **Booking Endpoints:** Create (201/409/401), List user bookings, Cancel (200/400/403), Admin status update (200/403).

  - **Supporting Endpoints:** Favorites toggle, Notifications unread count, Admin analytics overview, Health check.

- **Environment Variables** (Priority: P0 — Critical)
  - **Backend:** 28 variables covering database, Redis, JWT, AWS S3, SMTP, Sentry, CORS, rate limiting.

  - **Frontend:** 5 variables prefixed `NEXT_PUBLIC_`.

  - **Admin:** 2 variables prefixed `VITE_`.

  - `.env.example`**:** Committed to version control with placeholder values and comments.

- **Code Patterns & Naming Conventions** (Priority: P0 — Critical)
  - **Backend Patterns:** Prisma singleton, controller → service → apiResponse flow, Prisma `$transaction` for bookings, cache-aside with Redis, `$queryRaw` for full-text search.

  - **Frontend Patterns:** Zustand auth store with `persist` (token in memory only), Axios interceptor for silent refresh, TanStack Query hooks, optimistic UI for favorites, booking wizard store.

  - **Naming:** PascalCase interfaces, camelCase functions, kebab-case routes, SCREAMING_SNAKE_CASE constants, Conventional Commits.

- **Database Indexes & Query Optimization** (Priority: P1 — High)
  - **Prisma Indexes:** 25+ `@@index` declarations across all models, including composite indexes for hot queries.

  - **Full-text Search Indexes:** PostgreSQL GIN indexes on `properties` and `locations` using `to_tsvector('arabic', ...)`.

  - **Connection Pooling:** `connection_limit=10&pool_timeout=30` in DATABASE_URL; `?pgbouncer=true` for production.

  - **Seed Data:** 1 SUPER_ADMIN, 3 Locations, 3 Developers, 5 Properties, 15–25 Units with bilingual data.

- **Email Templates** (Priority: P1 — High)
  - **Six Templates:** booking-created, booking-confirmed, booking-cancelled, email-verification, password-reset, account-suspended — each with Arabic and English variants.

  - **Design Standards:** DEYAR Blue (#1A3C6E) header, S3-hosted logo, RTL for Arabic, responsive HTML, plain text fallback.

- **CI/CD Pipeline** (Priority: P1 — High)
  - **Five Jobs:** lint-and-typecheck → test (with Postgres + Redis services) → build → deploy-staging (auto) → deploy-production (manual approval).

  - **Quality Gates:** ESLint, `tsc --noEmit`, Jest with 80%+ coverage, Prisma migrate on fresh DB.

- **Acceptance Criteria Matrix** (Priority: P1 — High)
  - **15 Functional Criteria:** AC-01 through AC-15 covering registration, login, RBAC, property listing, search, booking lifecycle, favorites, image upload, email, admin dashboard.

  - **12 Technical Criteria:** TC-01 through TC-12 covering page load, LCP, API p95, uptime, error rate, migrations, WCAG, concurrency, coverage, cross-browser, RTL/LTR, responsive.

---

## User Experience

**Entry Point & First-Time User Experience**

- A new engineer clones the monorepo and reads this TSD as their implementation bible.

- They copy the `.env.example` to `.env`, fill in local PostgreSQL and Redis connection strings, and run `npx prisma migrate dev` followed by `npx prisma db seed`.

- The backend starts with `npm run dev` (nodemon + ts-node on port 4000), the frontend with `npm run dev` (Next.js on port 3000), and the admin with `npm run dev` (Vite on port 5173).

- The seed data provides a SUPER_ADMIN account (`admin@deyar.com` / `Admin123!`), 5 published properties, and 15–25 units to immediately test all flows.

**Core Experience**

- **Step 1:** Engineer implements a new endpoint (e.g., `POST /api/v1/bookings`).
  - They create the Zod schema in `src/schemas/booking.schema.ts` following the exact `createBookingSchema` definition in this document.

  - They create the service function in `src/services/bookingService.ts` following the Prisma `$transaction` pattern.

  - They create the controller in `src/controllers/bookingController.ts` following the try/catch → `next(error)` pattern.

  - They register the route in `src/routes/booking.routes.ts` with `authenticate` and `validate` middleware.

- **Step 2:** Engineer implements the corresponding frontend hook.
  - They define the TypeScript types using the interfaces from this document (`CreateBookingInput`, `Booking`, `ApiResponse<Booking>`).

  - They create a TanStack Query mutation in `src/hooks/useBookings.ts` following the `useCreateBooking` pattern.

  - They wire it into the booking wizard using the `useBookingStore` Zustand store.

- **Step 3:** Engineer writes tests.
  - Backend: Integration test using `supertest` with a test database (`TEST_DATABASE_URL`), asserting the exact response shapes defined in the API contracts section.

  - Frontend: Component test using `@testing-library/react` with mocked API responses matching the contract shapes.

---

## Technology Stack — Pinned Versions

### Backend (`backend/package.json`)

| Package              | Version        | Purpose                      |
| -------------------- | -------------- | ---------------------------- |
| `node`               | `^20.0.0`      | Runtime                      |
| `typescript`         | `^5.4.0`       | Language                     |
| `express`            | `^4.19.0`      | HTTP framework               |
| `@prisma/client`     | `^5.10.0`      | ORM / DB client              |
| `prisma`             | `^5.10.0`      | CLI (devDependency)          |
| `zod`                | `^3.22.0`      | Validation                   |
| `bcryptjs`           | `^2.4.3`       | Password hashing             |
| `jsonwebtoken`       | `^9.0.2`       | JWT sign/verify              |
| `ioredis`            | `^5.3.2`       | Redis client                 |
| `nodemailer`         | `^6.9.9`       | Email transport              |
| `multer`             | `^1.4.5-lts.1` | Multipart upload             |
| `sharp`              | `^0.33.2`      | Image processing             |
| `@aws-sdk/client-s3` | `^3.525.0`     | S3 uploads                   |
| `morgan`             | `^1.10.0`      | HTTP logging                 |
| `helmet`             | `^7.1.0`       | Security headers             |
| `cors`               | `^2.8.5`       | CORS middleware              |
| `express-rate-limit` | `^7.2.0`       | Rate limiting                |
| `rate-limit-redis`   | `^4.2.0`       | Redis store for rate limit   |
| `prom-client`        | `^15.1.0`      | Prometheus metrics           |
| `@sentry/node`       | `^7.108.0`     | Error tracking               |
| `nodemon`            | `^3.1.0`       | Dev auto-reload (dev)        |
| `ts-node`            | `^10.9.2`      | TS execution (dev)           |
| `jest`               | `^29.7.0`      | Test runner (dev)            |
| `supertest`          | `^6.3.4`       | HTTP integration tests (dev) |

### Frontend (`frontend/package.json`)

| Package                 | Version    | Purpose                     |
| ----------------------- | ---------- | --------------------------- |
| `next`                  | `^14.1.0`  | SSR/SSG framework           |
| `react`                 | `^18.2.0`  | UI library                  |
| `typescript`            | `^5.4.0`   | Language                    |
| `tailwindcss`           | `^3.4.1`   | Utility CSS                 |
| `next-intl`             | `^3.9.0`   | i18n / RTL                  |
| `zustand`               | `^4.5.2`   | State management            |
| `@tanstack/react-query` | `^5.28.0`  | Server-state caching        |
| `axios`                 | `^1.6.8`   | HTTP client                 |
| `react-hook-form`       | `^7.51.0`  | Form management             |
| `zod`                   | `^3.22.0`  | Validation (shared schemas) |
| `@hookform/resolvers`   | `^3.3.4`   | RHF + Zod bridge            |
| `leaflet`               | `^1.9.4`   | Interactive maps            |
| `react-leaflet`         | `^4.2.1`   | Leaflet React wrapper       |
| `@sentry/nextjs`        | `^7.108.0` | Error tracking              |
| `clsx`                  | `^2.1.0`   | Class merging util          |

### Admin (`admin/package.json`)

| Package                 | Version    | Purpose              |
| ----------------------- | ---------- | -------------------- |
| `vite`                  | `^5.1.6`   | Build tool           |
| `react`                 | `^18.2.0`  | UI library           |
| `react-router-dom`      | `^6.22.3`  | Client routing       |
| `@mui/material`         | `^5.15.12` | Component library    |
| `@mui/x-data-grid`      | `^7.0.0`   | Data tables          |
| `recharts`              | `^2.12.2`  | Analytics charts     |
| `zustand`               | `^4.5.2`   | State management     |
| `@tanstack/react-query` | `^5.28.0`  | Server-state caching |
| `axios`                 | `^1.6.8`   | HTTP client          |
| `zod`                   | `^3.22.0`  | Validation           |
| `react-hook-form`       | `^7.51.0`  | Form management      |
| `@tiptap/react`         | `^2.2.4`   | Rich text editor     |

---

## Environment Variables

### Backend `.env.example`

```bash
# ── Database ──────────────────────────────────────────────
DATABASE_URL="postgresql://deyar_user:password@localhost:5432/deyar?schema=public&connection_limit=10&pool_timeout=30"
TEST_DATABASE_URL="postgresql://deyar_user:password@localhost:5432/deyar_test?schema=public"

# ── Redis ─────────────────────────────────────────────────
REDIS_URL="redis://localhost:6379"
REDIS_PASSWORD=""

# ── JWT ───────────────────────────────────────────────────
JWT_ACCESS_SECRET="your-access-secret-minimum-32-chars"
JWT_REFRESH_SECRET="your-refresh-secret-minimum-32-chars"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# ── App ───────────────────────────────────────────────────
NODE_ENV="development"
PORT=4000
API_URL="http://localhost:4000"
FRONTEND_URL="http://localhost:3000"
ADMIN_URL="http://localhost:5173"

# ── AWS S3 ────────────────────────────────────────────────
AWS_REGION="me-south-1"
AWS_ACCESS_KEY_ID="AKIAIOSFODNN7EXAMPLE"
AWS_SECRET_ACCESS_KEY="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
AWS_S3_BUCKET="deyar-media-dev"
AWS_CLOUDFRONT_URL="https://d1234567890.cloudfront.net"

# ── SMTP ──────────────────────────────────────────────────
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER="noreply@deyar.com"
SMTP_PASS="your-app-password"
EMAIL_FROM="DEYAR <noreply@deyar.com>"

# ── Rate Limiting ─────────────────────────────────────────
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=100
AUTH_RATE_LIMIT_MAX=5

# ── Sentry ────────────────────────────────────────────────
SENTRY_DSN="https://examplePublicKey@o0.ingest.sentry.io/0"

# ── CORS Whitelist ────────────────────────────────────────
CORS_ORIGINS="http://localhost:3000,http://localhost:5173"
```

### Frontend `.env.local`

```bash
NEXT_PUBLIC_API_URL="http://localhost:4000/api/v1"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_GOOGLE_MAPS_KEY="AIzaSyYourKeyHere"
NEXT_PUBLIC_SENTRY_DSN="https://examplefrontend@o0.ingest.sentry.io/1"
NEXT_PUBLIC_CLOUDFRONT_URL="https://d1234567890.cloudfront.net"
```

### Admin `.env`

```bash
VITE_API_URL="http://localhost:4000/api/v1"
VITE_APP_URL="http://localhost:5173"
```

---

## TypeScript Interfaces

### API Envelope

```typescript
// shared/types/api.types.ts

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiError {
  code: string; // e.g. "VALIDATION_ERROR", "NOT_FOUND", "CONFLICT"
  message: string;
  details?: Record<string, string[]>; // field-level errors from Zod
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  meta?: PaginationMeta;
  error?: ApiError;
}
```

### Domain Types

```typescript
// shared/types/domain.types.ts

export type UserRole = "CUSTOMER" | "ADMIN" | "SUPER_ADMIN";
export type UserStatus = "ACTIVE" | "SUSPENDED" | "DELETED";
export type PropertyType =
  | "APARTMENT"
  | "VILLA"
  | "OFFICE"
  | "SHOP"
  | "STUDIO"
  | "DUPLEX"
  | "PENTHOUSE"
  | "TOWNHOUSE";
export type PropertyStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type UnitType = PropertyType;
export type UnitAvailability = "AVAILABLE" | "RESERVED" | "SOLD";
export type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
export type NotificationType =
  | "BOOKING_CREATED"
  | "BOOKING_CONFIRMED"
  | "BOOKING_CANCELLED"
  | "SYSTEM_ALERT";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  role: UserRole;
  status: UserStatus;
  isEmailVerified: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface Developer {
  id: string;
  name: string;
  nameAr: string;
  description: string | null;
  descriptionAr: string | null;
  logoUrl: string | null;
  contactInfo: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  id: string;
  city: string;
  cityAr: string;
  district: string;
  districtAr: string;
  lat: number | null;
  lng: number | null;
}

export interface PropertyImage {
  id: string;
  url: string;
  lqip: string | null;
  order: number;
}

export interface UnitImage {
  id: string;
  url: string;
  lqip: string | null;
  order: number;
}

export interface Unit {
  id: string;
  unitIdentifier: string;
  type: UnitType;
  availability: UnitAvailability;
  price: number;
  areaSqm: number;
  bedrooms: number | null;
  bathrooms: number | null;
  floor: number | null;
  floorPlanUrl: string | null;
  paymentPlan: Record<string, unknown> | null;
  propertyId: string;
  images: UnitImage[];
  createdAt: string;
  updatedAt: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  type: PropertyType;
  status: PropertyStatus;
  isFeatured: boolean;
  amenities: string[] | null;
  developerId: string;
  locationId: string;
  developer: Developer;
  location: Location;
  units: Unit[];
  images: PropertyImage[];
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  referenceNumber: string;
  status: BookingStatus;
  notes: string | null;
  adminNotes: string | null;
  cancellationReason: string | null;
  userId: string;
  propertyId: string;
  unitId: string;
  property: Pick<Property, "id" | "slug" | "title" | "titleAr" | "images">;
  unit: Pick<
    Unit,
    "id" | "unitIdentifier" | "type" | "price" | "bedrooms" | "areaSqm"
  >;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  titleAr: string;
  message: string;
  messageAr: string;
  isRead: boolean;
  userId: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  details: Record<string, unknown> | null;
  ipAddress: string | null;
  userId: string | null;
  user: Pick<User, "id" | "firstName" | "lastName" | "email"> | null;
  createdAt: string;
}
```

---

## Zod Validation Schemas

### Auth Schemas (`backend/src/schemas/auth.schema.ts`)

```typescript
import { z } from "zod";

const egyptianPhone = z
  .string()
  .regex(/^\+20[0-9]{10}$/, "Phone must be Egyptian format: +20XXXXXXXXXX");

const passwordStrength = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one digit")
  .regex(
    /[^A-Za-z0-9]/,
    "Password must contain at least one special character",
  );

export const registerSchema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: z.string().email().toLowerCase(),
  phone: egyptianPhone.optional(),
  password: passwordStrength,
});

export const loginSchema = z.object({
  email: z.string().email().toLowerCase(),
  password: z.string().min(1),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email().toLowerCase(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: passwordStrength,
});

export const updateProfileSchema = z.object({
  firstName: z.string().min(2).max(50).optional(),
  lastName: z.string().min(2).max(50).optional(),
  phone: egyptianPhone.optional().nullable(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: passwordStrength,
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
```

### Property & Unit Schemas (`backend/src/schemas/property.schema.ts`)

```typescript
import { z } from "zod";

export const createPropertySchema = z.object({
  title: z.string().min(3).max(200),
  titleAr: z.string().min(3).max(200),
  description: z.string().min(10),
  descriptionAr: z.string().min(10),
  type: z.enum([
    "APARTMENT",
    "VILLA",
    "OFFICE",
    "SHOP",
    "STUDIO",
    "DUPLEX",
    "PENTHOUSE",
    "TOWNHOUSE",
  ]),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  isFeatured: z.boolean().default(false),
  amenities: z.array(z.string()).optional(),
  developerId: z.string().uuid(),
  locationId: z.string().uuid(),
});

export const updatePropertySchema = createPropertySchema.partial();

// Query params — coerce strings to numbers
export const propertyQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  type: z
    .enum([
      "APARTMENT",
      "VILLA",
      "OFFICE",
      "SHOP",
      "STUDIO",
      "DUPLEX",
      "PENTHOUSE",
      "TOWNHOUSE",
    ])
    .optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
  city: z.string().optional(),
  district: z.string().optional(),
  developerId: z.string().uuid().optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  bedrooms: z.coerce.number().int().min(0).optional(),
  bathrooms: z.coerce.number().int().min(0).optional(),
  minArea: z.coerce.number().min(0).optional(),
  availability: z.enum(["AVAILABLE", "RESERVED", "SOLD"]).optional(),
  featured: z.coerce.boolean().optional(),
  q: z.string().max(200).optional(), // full-text query
  sortBy: z.enum(["createdAt", "price", "areaSqm"]).default("createdAt"),
  sortDir: z.enum(["asc", "desc"]).default("desc"),
});

export const createUnitSchema = z.object({
  unitIdentifier: z.string().min(1).max(20),
  type: z.enum([
    "APARTMENT",
    "VILLA",
    "OFFICE",
    "SHOP",
    "STUDIO",
    "DUPLEX",
    "PENTHOUSE",
    "TOWNHOUSE",
  ]),
  price: z.number().positive(),
  areaSqm: z.number().positive(),
  bedrooms: z.number().int().min(0).optional(),
  bathrooms: z.number().int().min(0).optional(),
  floor: z.number().int().optional(),
  paymentPlan: z.record(z.unknown()).optional(),
});

export const updateUnitSchema = createUnitSchema.partial();

export type CreatePropertyInput = z.infer<typeof createPropertySchema>;
export type PropertyQueryInput = z.infer<typeof propertyQuerySchema>;
export type CreateUnitInput = z.infer<typeof createUnitSchema>;
```

### Booking Schema (`backend/src/schemas/booking.schema.ts`)

```typescript
import { z } from "zod";

export const createBookingSchema = z.object({
  unitId: z.string().uuid(),
  notes: z.string().max(500).optional(),
});

export const updateBookingStatusSchema = z.object({
  status: z.enum(["CONFIRMED", "CANCELLED", "COMPLETED"]),
  adminNotes: z.string().max(1000).optional(),
  cancellationReason: z.string().max(500).optional(),
});

export const cancelBookingSchema = z.object({
  cancellationReason: z.string().max(500).optional(),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type UpdateBookingStatusInput = z.infer<
  typeof updateBookingStatusSchema
>;
```

---

## API Request/Response Contracts

### Response Format

All endpoints return this envelope:

```json
// Success (with data)
{ "success": true, "data": { ... } }

// Success (paginated)
{ "success": true, "data": [...], "meta": { "total": 100, "page": 1, "limit": 20, "totalPages": 5, "hasNext": true, "hasPrev": false } }

// Error
{ "success": false, "error": { "code": "NOT_FOUND", "message": "Property not found" } }

// Validation Error
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Invalid input", "details": { "email": ["Invalid email format"] } } }
```

### Error Code Registry

| HTTP Status | Code               | Trigger                                  |
| ----------- | ------------------ | ---------------------------------------- |
| 400         | `VALIDATION_ERROR` | Zod schema failure                       |
| 400         | `BAD_REQUEST`      | Invalid business logic request           |
| 401         | `UNAUTHORIZED`     | Missing or expired JWT                   |
| 403         | `FORBIDDEN`        | Role does not permit action              |
| 404         | `NOT_FOUND`        | Resource not found                       |
| 409         | `CONFLICT`         | Duplicate resource / unit already booked |
| 410         | `UNIT_UNAVAILABLE` | Unit RESERVED or SOLD at booking time    |
| 422         | `UNPROCESSABLE`    | Invalid image format from Sharp          |
| 429         | `RATE_LIMITED`     | Rate limit exceeded                      |
| 500         | `INTERNAL_ERROR`   | Unexpected server error                  |
| 502         | `UPSTREAM_ERROR`   | S3 / SMTP upstream failure               |

### Auth Endpoints

#### `POST /api/v1/auth/register` — 201

```json
// Request
{ "firstName": "Ahmed", "lastName": "Hassan", "email": "ahmed@example.com", "password": "Secret123!", "phone": "+201001234567" }

// Response 201
{ "success": true, "data": { "user": { "id": "uuid", "firstName": "Ahmed", "email": "ahmed@example.com", "role": "CUSTOMER", "isEmailVerified": false } } }
// Response 409 — email already registered
```

#### `POST /api/v1/auth/login` — 200 + httpOnly `refreshToken` cookie

```json
// Request
{ "email": "ahmed@example.com", "password": "Secret123!" }

// Response 200
{ "success": true, "data": { "accessToken": "eyJ...", "user": { "id": "uuid", "firstName": "Ahmed", "role": "CUSTOMER" } } }
```

#### `POST /api/v1/auth/refresh-token` — 200

Reads `refreshToken` from httpOnly cookie. Returns new `accessToken`.

#### `POST /api/v1/auth/logout` — 204

Clears `refreshToken` cookie and deletes hash from Redis.

#### `POST /api/v1/auth/forgot-password` — 200

```json
{ "email": "ahmed@example.com" }
// Response always 200 (prevent user enumeration)
```

#### `POST /api/v1/auth/reset-password` — 200

```json
{ "token": "...", "password": "NewSecret123!" }
```

#### `GET /api/v1/auth/verify-email?token=...` — 302 redirect

#### `GET /api/v1/auth/me` — 200 (requires auth)

Returns current user object.

#### `PUT /api/v1/auth/me` — 200 (requires auth)

```json
{ "firstName": "Ahmed", "lastName": "Ali", "phone": "+201001234567" }
```

#### `PUT /api/v1/auth/me/password` — 200 (requires auth)

```json
{ "currentPassword": "Secret123!", "newPassword": "NewSecret456!" }
```

---

### Property Endpoints

#### `GET /api/v1/properties` — 200 (public)

Query params: `page`, `limit`, `type`, `city`, `district`, `minPrice`, `maxPrice`, `bedrooms`, `developerId`, `featured`, `q`, `sortBy`, `sortDir`

```json
{
  "success": true,
  "data": [
    {
      "id": "...",
      "slug": "nile-towers",
      "title": "Nile Towers",
      "type": "APARTMENT",
      "status": "PUBLISHED",
      "location": { "city": "Cairo", "district": "Zamalek" },
      "developer": { "name": "Orascom", "logoUrl": "..." },
      "images": [{ "url": "...", "lqip": "..." }]
    }
  ],
  "meta": { "total": 87, "page": 1, "limit": 20, "totalPages": 5 }
}
```

#### `GET /api/v1/properties/featured` — 200 (public, Redis-cached 5min)

#### `GET /api/v1/properties/:slug` — 200 (public, Redis-cached 2min)

Returns full property with `units`, `images`, `developer`, `location`.

#### `GET /api/v1/properties/:slug/units` — 200 (public)

Returns all units for a property.

#### `GET /api/v1/search?q=نيل&city=Cairo` — 200 (public, Redis-cached 3min)

Full-text search using PostgreSQL `tsvector`.

---

### Booking Endpoints

#### `POST /api/v1/bookings` — 201 (requires auth + email verified)

```json
// Request
{ "unitId": "uuid", "notes": "Prefer 3rd floor" }

// Response 201
{ "success": true, "data": { "id": "uuid", "referenceNumber": "DYR-20260323-K7M2", "status": "PENDING", "unit": { "id": "...", "unitIdentifier": "A-301" }, "property": { "slug": "nile-towers", "title": "Nile Towers" } } }

// Response 409 — unit just became unavailable
{ "success": false, "error": { "code": "UNIT_UNAVAILABLE", "message": "This unit is no longer available" } }
```

#### `GET /api/v1/bookings` — 200 (requires auth)

Returns current user's bookings (paginated). Query: `status`, `page`, `limit`.

#### `GET /api/v1/bookings/:id` — 200 (requires auth, owns booking)

#### `PUT /api/v1/bookings/:id/cancel` — 200 (requires auth, PENDING only)

```json
{ "cancellationReason": "Changed my mind" }
```

---

### Favorites Endpoints

#### `POST /api/v1/favorites/:propertyId` — 200 (requires auth)

Toggle: adds if absent, removes if present.

```json
{ "success": true, "data": { "isFavorited": true } }
```

#### `GET /api/v1/favorites` — 200 (requires auth)

Returns user's saved properties (paginated).

---

### Notification Endpoints

#### `GET /api/v1/notifications` — 200 (requires auth)

#### `GET /api/v1/notifications/unread-count` — 200 (requires auth)

```json
{ "success": true, "data": { "count": 3 } }
```

#### `PUT /api/v1/notifications/:id/read` — 200 (requires auth)

#### `PUT /api/v1/notifications/read-all` — 200 (requires auth)

---

### Admin Endpoints (`/api/v1/admin/` — ADMIN or SUPER_ADMIN)

| Method   | Path                                    | Description                                |
| -------- | --------------------------------------- | ------------------------------------------ |
| `GET`    | `/admin/users`                          | List users (search, filter by role/status) |
| `GET`    | `/admin/users/:id`                      | User detail                                |
| `PUT`    | `/admin/users/:id/status`               | Update status (ACTIVE/SUSPENDED/DELETED)   |
| `GET`    | `/admin/properties`                     | List all properties (any status)           |
| `POST`   | `/admin/properties`                     | Create property                            |
| `PUT`    | `/admin/properties/:id`                 | Update property                            |
| `DELETE` | `/admin/properties/:id`                 | Archive property (soft)                    |
| `POST`   | `/admin/properties/:id/images`          | Upload property images (multipart)         |
| `DELETE` | `/admin/properties/:id/images/:imageId` | Remove image                               |
| `GET`    | `/admin/properties/:id/units`           | List units                                 |
| `POST`   | `/admin/properties/:id/units`           | Create unit                                |
| `PUT`    | `/admin/units/:id`                      | Update unit                                |
| `DELETE` | `/admin/units/:id`                      | Delete unit                                |
| `GET`    | `/admin/bookings`                       | List bookings (filter by status/date)      |
| `GET`    | `/admin/bookings/:id`                   | Booking detail                             |
| `PUT`    | `/admin/bookings/:id/status`            | Update booking status                      |
| `GET`    | `/admin/developers`                     | List developers                            |
| `POST`   | `/admin/developers`                     | Create developer                           |
| `PUT`    | `/admin/developers/:id`                 | Update developer                           |
| `GET`    | `/admin/content-pages`                  | List content pages                         |
| `PUT`    | `/admin/content-pages/:slug`            | Update content page                        |
| `GET`    | `/admin/analytics/overview`             | KPI overview                               |
| `GET`    | `/admin/analytics/bookings`             | Booking trend data                         |
| `GET`    | `/admin/analytics/users`                | User growth data                           |
| `GET`    | `/admin/audit-logs`                     | List audit logs (SUPER_ADMIN only)         |

---

## Code Patterns

### Prisma Singleton (`backend/src/config/prisma.ts`)

```typescript
import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

const prisma =
  globalThis.__prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "warn", "error"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.__prisma = prisma;
}

export default prisma;
```

### Controller Pattern (`backend/src/controllers/booking.controller.ts`)

```typescript
import { Request, Response, NextFunction } from "express";
import { bookingService } from "../services/booking.service";
import { apiResponse } from "../utils/api-response";

export const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const booking = await bookingService.create(req.user!.id, req.body);
    return res.status(201).json(apiResponse.success(booking));
  } catch (error) {
    next(error);
  }
};
```

### Service Pattern with Transaction (`backend/src/services/booking.service.ts`)

```typescript
import prisma from "../config/prisma";
import { generateBookingReference } from "../utils/reference";
import { ConflictError, NotFoundError } from "../errors";
import { notificationService } from "./notification.service";

export const bookingService = {
  async create(userId: string, input: { unitId: string; notes?: string }) {
    const booking = await prisma.$transaction(async (tx) => {
      // 1. Lock-read the unit inside the transaction
      const unit = await tx.unit.findUnique({
        where: { id: input.unitId },
        include: {
          property: { select: { id: true, title: true, slug: true } },
        },
      });

      if (!unit) throw new NotFoundError("Unit not found");
      if (unit.availability !== "AVAILABLE")
        throw new ConflictError(
          "UNIT_UNAVAILABLE",
          "This unit is no longer available",
        );

      // 2. Atomically mark unit RESERVED
      await tx.unit.update({
        where: { id: input.unitId },
        data: { availability: "RESERVED" },
      });

      // 3. Create booking inside same transaction
      return tx.booking.create({
        data: {
          referenceNumber: generateBookingReference(),
          userId,
          propertyId: unit.propertyId,
          unitId: input.unitId,
          notes: input.notes,
        },
        include: {
          unit: {
            select: {
              id: true,
              unitIdentifier: true,
              type: true,
              price: true,
              bedrooms: true,
              areaSqm: true,
            },
          },
          property: {
            select: {
              id: true,
              slug: true,
              title: true,
              titleAr: true,
              images: { take: 1, orderBy: { order: "asc" } },
            },
          },
        },
      });
    });

    // 4. Side-effects OUTSIDE transaction (not rolled back if they fail)
    await notificationService.sendBookingCreated(booking);

    return booking;
  },
};
```

### Booking Reference Generator (`backend/src/utils/reference.ts`)

```typescript
export function generateBookingReference(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, ""); // "20260323"
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous chars
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `DYR-${date}-${suffix}`; // e.g. DYR-20260323-K7M2
}
```

### Cache-Aside Pattern (`backend/src/services/cache.service.ts`)

```typescript
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL!, {
  retryStrategy: (times) => Math.min(times * 100, 3000), // exponential backoff
  maxRetriesPerRequest: 3,
  enableReadyCheck: false,
});

redis.on("error", (err) => console.error("[Redis]", err.message));

export const cacheService = {
  async get<T>(key: string): Promise<T | null> {
    try {
      const raw = await redis.get(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null; // graceful degradation
    }
  },

  async set(key: string, value: unknown, ttlSeconds: number): Promise<void> {
    try {
      await redis.setex(key, ttlSeconds, JSON.stringify(value));
    } catch {
      /* intentional no-op */
    }
  },

  async del(key: string): Promise<void> {
    try {
      await redis.del(key);
    } catch {
      /* intentional no-op */
    }
  },

  async delPattern(pattern: string): Promise<void> {
    try {
      const keys = await redis.keys(pattern);
      if (keys.length) await redis.del(...keys);
    } catch {
      /* intentional no-op */
    }
  },
};
```

### Redis Cache Key Inventory

| Key Pattern              | TTL    | Set On                         | Invalidated On                |
| ------------------------ | ------ | ------------------------------ | ----------------------------- |
| `properties:featured`    | 5 min  | Featured list request (miss)   | Admin property update         |
| `property:{slug}`        | 2 min  | Property detail request (miss) | Admin property update         |
| `locations:all`          | 60 min | Location list request (miss)   | Admin location change         |
| `developers:all`         | 60 min | Developer list request (miss)  | Admin developer change        |
| `search:{md5hash}`       | 3 min  | Search request (miss)          | — (TTL-only expiry)           |
| `refresh:{userId}`       | 7 days | User login                     | User logout / password change |
| `ratelimit:{ip}:{route}` | 1 min  | Every request                  | — (TTL-only)                  |
| `pwreset:{token}`        | 1 hr   | Forgot password                | Token used                    |
| `emailverify:{token}`    | 24 hr  | Registration                   | Email verified                |

### Full-Text Search Pattern

```typescript
// backend/src/services/property.service.ts
import { Prisma } from "@prisma/client";
import prisma from "../config/prisma";

async function search(query: string, limit = 20, offset = 0) {
  const results = await prisma.$queryRaw<Array<{ id: string; rank: number }>>(
    Prisma.sql`
      SELECT id, ts_rank(
        to_tsvector('arabic', coalesce(title,'') || ' ' || coalesce(title_ar,'') || ' ' || coalesce(description,'')),
        plainto_tsquery('arabic', ${query})
      ) AS rank
      FROM properties
      WHERE status = 'PUBLISHED'
        AND to_tsvector('arabic', coalesce(title,'') || ' ' || coalesce(title_ar,'') || ' ' || coalesce(description,''))
            @@ plainto_tsquery('arabic', ${query})
      ORDER BY rank DESC
      LIMIT ${limit} OFFSET ${offset}
    `,
  );
  const ids = results.map((r) => r.id);
  return prisma.property.findMany({
    where: { id: { in: ids } },
    include: {
      developer: true,
      location: true,
      images: { take: 1, orderBy: { order: "asc" } },
    },
  });
}
```

### Validate Middleware (`backend/src/middleware/validate.ts`)

```typescript
import { ZodSchema } from "zod";
import { Request, Response, NextFunction } from "express";

export const validate =
  (schema: ZodSchema, target: "body" | "query" = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(target === "body" ? req.body : req.query);
    if (!result.success) {
      const details: Record<string, string[]> = {};
      result.error.errors.forEach((e) => {
        const field = e.path.join(".");
        details[field] = [...(details[field] ?? []), e.message];
      });
      return res.status(400).json({
        success: false,
        error: { code: "VALIDATION_ERROR", message: "Invalid input", details },
      });
    }
    if (target === "body") req.body = result.data;
    else
      (req as Request & { validatedQuery: unknown }).validatedQuery =
        result.data;
    next();
  };
```

### Axios Interceptors — Frontend (`frontend/src/lib/api-client.ts`)

```typescript
import axios from "axios";
import { useAuthStore } from "../stores/auth-store";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

// Inject access token on every request
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshing: Promise<string | null> | null = null;

// Silent refresh on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      if (!refreshing) {
        refreshing = api
          .post("/auth/refresh-token")
          .then((res) => res.data.data.accessToken as string)
          .catch(() => null)
          .finally(() => {
            refreshing = null;
          });
      }
      const newToken = await refreshing;
      if (newToken) {
        useAuthStore.getState().setAccessToken(newToken);
        original.headers.Authorization = `Bearer ${newToken}`;
        return api(original);
      }
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  },
);

export default api;
```

### Zustand Auth Store (`frontend/src/stores/auth-store.ts`)

```typescript
import { create } from "zustand";
import { User } from "../types";

interface AuthState {
  user: User | null;
  accessToken: string | null; // in-memory only, never persisted
  isHydrated: boolean;
  setAuth: (user: User, token: string) => void;
  setAccessToken: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isHydrated: false,
  setAuth: (user, accessToken) => set({ user, accessToken, isHydrated: true }),
  setAccessToken: (accessToken) => set({ accessToken }),
  logout: () => set({ user: null, accessToken: null }),
}));
```

### Zustand Booking Wizard Store (`frontend/src/stores/booking-store.ts`)

```typescript
import { create } from "zustand";
import { Unit, Property } from "../types";

interface BookingWizardState {
  step: 1 | 2 | 3 | 4;
  property: Property | null;
  unit: Unit | null;
  customerDetails: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    notes: string;
  } | null;
  bookingReference: string | null;
  setStep: (step: 1 | 2 | 3 | 4) => void;
  setProperty: (p: Property) => void;
  setUnit: (u: Unit) => void;
  setCustomerDetails: (d: BookingWizardState["customerDetails"]) => void;
  setBookingReference: (ref: string) => void;
  reset: () => void;
}

export const useBookingStore = create<BookingWizardState>((set) => ({
  step: 1,
  property: null,
  unit: null,
  customerDetails: null,
  bookingReference: null,
  setStep: (step) => set({ step }),
  setProperty: (property) => set({ property }),
  setUnit: (unit) => set({ unit }),
  setCustomerDetails: (customerDetails) => set({ customerDetails }),
  setBookingReference: (bookingReference) => set({ bookingReference, step: 4 }),
  reset: () =>
    set({
      step: 1,
      property: null,
      unit: null,
      customerDetails: null,
      bookingReference: null,
    }),
}));
```

---

## Naming Conventions

| Concern               | Convention                        | Example                                      |
| --------------------- | --------------------------------- | -------------------------------------------- |
| TypeScript interfaces | `PascalCase`                      | `BookingStatus`, `ApiResponse<T>`            |
| TypeScript functions  | `camelCase`                       | `createBooking`, `generateReference`         |
| React components      | `PascalCase` file + export        | `BookingWizard.tsx`                          |
| API route files       | `kebab-case.routes.ts`            | `booking.routes.ts`                          |
| Service files         | `camelCase.service.ts`            | `booking.service.ts`                         |
| Controller files      | `camelCase.controller.ts`         | `booking.controller.ts`                      |
| Schema files          | `camelCase.schema.ts`             | `booking.schema.ts`                          |
| Prisma field names    | `camelCase`                       | `referenceNumber`, `titleAr`                 |
| DB column names       | `snake_case` (auto by Prisma)     | `reference_number`, `title_ar`               |
| Constants             | `SCREAMING_SNAKE_CASE`            | `MAX_IMAGE_SIZE_MB`                          |
| Git branches          | `type/scope`                      | `feat/booking-wizard`, `fix/unit-conflict`   |
| Commit messages       | Conventional Commits              | `feat(booking): add atomic unit reservation` |
| URL routes            | `kebab-case`                      | `/api/v1/content-pages`                      |
| Redis keys            | `namespace:identifier`            | `property:nile-towers`, `refresh:userId`     |
| S3 object keys        | `type/userId/timestamp-name.webp` | `properties/abc123/1711228800000-main.webp`  |

---

## Acceptance Criteria Matrix

### Functional Criteria

| ID    | Feature             | Criterion                                                                           | Validation Method             |
| ----- | ------------------- | ----------------------------------------------------------------------------------- | ----------------------------- |
| AC-01 | Registration        | User registers with valid email/password and receives verification email within 60s | Integration test + SMTP mock  |
| AC-02 | Email Verification  | Clicking verification link activates account; expired link (>24hr) returns 410      | Integration test              |
| AC-03 | Login               | Valid credentials return `accessToken` + set `refreshToken` httpOnly cookie         | Integration test              |
| AC-04 | RBAC                | CUSTOMER cannot access `/api/v1/admin/*`; returns 403                               | Integration test              |
| AC-05 | Property Listing    | `GET /properties` returns paginated results respecting all filter params            | Integration test              |
| AC-06 | Property Search     | Full-text search returns Arabic + English results; cache hit on repeat query        | Integration + manual          |
| AC-07 | Booking Creation    | Booking creates `DYR-YYYYMMDD-XXXX` reference; unit set to RESERVED                 | Integration test              |
| AC-08 | Booking Conflict    | Simultaneous booking of same unit; second request gets 409                          | Integration test (concurrent) |
| AC-09 | Booking Cancel      | PENDING booking cancels; unit restored to AVAILABLE                                 | Integration test              |
| AC-10 | Admin Status Update | Admin updates booking to CONFIRMED; customer receives in-app notification           | Integration test              |
| AC-11 | Favorites Toggle    | Toggle favorite twice returns `isFavorited: false`; unique constraint honored       | Integration test              |
| AC-12 | Image Upload        | Upload JPEG ≤10MB; Sharp produces WebP + LQIP thumbnail; CDN URL stored             | Integration test              |
| AC-13 | Invalid Image       | Upload corrupt file returns 422                                                     | Integration test              |
| AC-14 | Password Reset      | Reset token expires after 1hr; reuse returns 410                                    | Integration test              |
| AC-15 | Admin Analytics     | `/admin/analytics/overview` returns all 4 KPI values                                | Integration test              |

### Technical Criteria

| ID    | Area          | Criterion                                                                | Validation Method     |
| ----- | ------------- | ------------------------------------------------------------------------ | --------------------- |
| TC-01 | Page Load     | LCP <2.5s on desktop (Lighthouse)                                        | Lighthouse CI         |
| TC-02 | API Response  | p95 <2s under 500 VUs for 10min                                          | k6 load test          |
| TC-03 | Uptime        | 99.9% (≤43.8min downtime/month)                                          | UptimeRobot           |
| TC-04 | Error Rate    | <0.5% 5xx errors under normal load                                       | Prometheus            |
| TC-05 | Migrations    | `prisma migrate deploy` runs without errors on fresh DB                  | CI pipeline           |
| TC-06 | WCAG          | No critical violations (axe-core audit score)                            | Playwright + axe      |
| TC-07 | Concurrency   | Zero double-bookings under 100 concurrent booking requests for same unit | k6 /w custom check    |
| TC-08 | Coverage      | Backend service layer ≥80% Jest coverage                                 | Jest `--coverage`     |
| TC-09 | Cross-Browser | Core flow passes Chrome, Firefox, Safari, Edge                           | Playwright matrix     |
| TC-10 | RTL/LTR       | No layout overflow or text truncation in Arabic RTL                      | Playwright screenshot |
| TC-11 | Responsive    | No horizontal scroll on 375px viewport                                   | Playwright + manual   |
| TC-12 | Security      | 0 High/Critical findings in OWASP ZAP baseline scan                      | ZAP CI job            |

---

## CI/CD Pipeline

### GitHub Actions (`.github/workflows/ci.yml`)

```yaml
name: CI

on:
  push:
    branches: [main, staging]
  pull_request:

jobs:
  lint-and-typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: "20", cache: "npm" }
      - run: npm ci --prefix backend ; npm ci --prefix frontend ; npm ci --prefix admin
      - run: npm run lint --prefix backend ; npm run lint --prefix frontend ; npm run lint --prefix admin
      - run: npm run typecheck --prefix backend ; npm run typecheck --prefix frontend

  test:
    needs: lint-and-typecheck
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15
        env:
          {
            POSTGRES_DB: deyar_test,
            POSTGRES_USER: deyar,
            POSTGRES_PASSWORD: password,
          }
        options: --health-cmd pg_isready --health-interval 5s --health-timeout 5s --health-retries 5
      redis:
        image: redis:7-alpine
        options: --health-cmd "redis-cli ping" --health-interval 5s
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: "20", cache: "npm" }
      - run: npm ci --prefix backend
      - run: npx --prefix backend prisma migrate deploy
        env:
          DATABASE_URL: postgresql://deyar:password@localhost:5432/deyar_test
      - run: npm test --prefix backend -- --coverage --ci
        env:
          DATABASE_URL: postgresql://deyar:password@localhost:5432/deyar_test
          REDIS_URL: redis://localhost:6379

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: "20", cache: "npm" }
      - run: npm ci --prefix frontend ; npm run build --prefix frontend
      - run: npm ci --prefix admin ; npm run build --prefix admin
      - run: npm ci --prefix backend ; npm run build --prefix backend

  deploy-staging:
    needs: build
    if: github.ref == 'refs/heads/staging'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to staging
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.STAGING_HOST }}
          username: ${{ secrets.STAGING_USER }}
          key: ${{ secrets.STAGING_SSH_KEY }}
          script: |
            cd /var/www/deyar
            git pull origin staging
            npm ci --prefix backend
            npx --prefix backend prisma migrate deploy
            npm ci --prefix frontend && npm run build --prefix frontend
            npm ci --prefix admin && npm run build --prefix admin
            pm2 reload all

  deploy-production:
    needs: build
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production # requires manual approval in GitHub Environments
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to production
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.PROD_HOST }}
          username: ${{ secrets.PROD_USER }}
          key: ${{ secrets.PROD_SSH_KEY }}
          script: |
            cd /var/www/deyar
            git pull origin main
            npm ci --prefix backend
            npx --prefix backend prisma migrate deploy
            npm run build --prefix frontend
            npm run build --prefix admin
            pm2 reload all
```
