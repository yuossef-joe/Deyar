# DEYAR — Project Reference Document

> **Last Updated:** March 2026
> **Status:** MVP Backend scaffolded (code complete, pending `npm install` + integration testing). Admin panel UI complete (49/83 tasks). Customer frontend in progress (46/93 tasks).

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Architecture & Flow](#3-architecture--flow)
4. [Key Decisions & Reasoning](#4-key-decisions--reasoning)
5. [File Structure](#5-file-structure)
6. [Setup & Installation](#6-setup--installation)
7. [Features & Modules](#7-features--modules)
8. [APIs & Integrations](#8-apis--integrations)
9. [Conventions & Rules](#9-conventions--rules)
10. [Current Progress](#10-current-progress)
11. [Known Issues & Notes](#11-known-issues--notes)

---

## 1. Project Overview

**DEYAR** (ديار) is a **bilingual (Arabic/English) real estate discovery and booking platform** built for the **Egyptian market**.

### Problem Statement

Egyptian real estate buyers lack a unified, trustworthy digital platform to discover properties from verified developers, compare units, and submit booking requests — all in their native language with local conventions (EGP currency, +20 phone format, Cairo/Alexandria/Giza locations).

### What DEYAR Does

- Customers **browse**, **search**, and **filter** properties by type, city, district, price, bedrooms, bathrooms, and area
- Customers **book units** via an atomic transaction system that prevents double-booking
- Admins **manage** properties, units, developers, bookings, users, and content pages through a dashboard
- Everything is **bilingual** (English + Arabic) with **RTL support**
- Email verification, password reset, and in-app notifications keep users informed

### Target Market

| Attribute      | Value                                                                |
| -------------- | -------------------------------------------------------------------- |
| Country        | Egypt                                                                |
| Cities         | Cairo, Alexandria, Giza (6th of October)                             |
| Currency       | EGP (Egyptian Pound)                                                 |
| Phone format   | `+20XXXXXXXXXX` (regex: `/^\+20[0-9]{10}$/`)                         |
| Languages      | Arabic (default, RTL) + English                                      |
| Property types | Apartment, Villa, Office, Shop, Studio, Duplex, Penthouse, Townhouse |

---

## 2. Tech Stack

### Backend (Port 4000)

| Layer            | Technology                       | Version     |
| ---------------- | -------------------------------- | ----------- |
| Runtime          | Node.js                          | ^20         |
| Framework        | Express.js                       | ^4.19       |
| Language         | TypeScript                       | ^5.4        |
| ORM              | Prisma                           | ^5.10       |
| Database         | PostgreSQL                       | 15          |
| Cache / Sessions | Redis (via ioredis)              | 7 / ^5.3    |
| Validation       | Zod                              | ^3.22       |
| Auth             | jsonwebtoken + bcryptjs          | ^9.0 / ^2.4 |
| Email            | Nodemailer                       | ^6.9        |
| Image Processing | Sharp (Phase 5)                  | ^0.33       |
| File Upload      | Multer                           | ^1.4        |
| Security         | Helmet, CORS, express-rate-limit | Latest      |
| Logging          | Morgan                           | ^1.10       |
| Dev Tools        | nodemon, ts-node                 | Latest      |

### Customer Frontend (Port 3000)

| Layer         | Technology      | Version |
| ------------- | --------------- | ------- |
| Framework     | Next.js         | ^14.1   |
| Language      | TypeScript      | Latest  |
| Styling       | Tailwind CSS    | Latest  |
| State         | Zustand         | Latest  |
| Data Fetching | TanStack Query  | Latest  |
| Forms         | React Hook Form | Latest  |
| i18n          | next-intl       | Latest  |
| HTTP Client   | Axios           | Latest  |
| Maps          | Leaflet         | Latest  |

### Admin Panel (Port 5173)

| Layer         | Technology           | Version   |
| ------------- | -------------------- | --------- |
| Framework     | React + Vite         | 18 / ^5.1 |
| Language      | TypeScript           | Latest    |
| UI Library    | MUI (Material UI)    | ^5.15     |
| State         | Zustand              | Latest    |
| Data Fetching | TanStack React Query | Latest    |
| Charts        | Recharts             | Latest    |
| Routing       | React Router         | v6        |

### Infrastructure

| Component  | Tool                              |
| ---------- | --------------------------------- |
| DB         | PostgreSQL 15 (native or managed) |
| Cache      | Redis 7 (native or managed)       |
| Storage    | AWS S3 / MinIO (Phase 5)          |
| Monitoring | Sentry (Phase 5)                  |
| Email      | SMTP (Gmail or any SMTP provider) |

> **No Docker** is configured currently. PostgreSQL and Redis run natively or via managed cloud services.

---

## 3. Architecture & Flow

### High-Level Architecture

```
┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│  Customer App    │     │  Admin Panel     │     │  SMTP Server     │
│  Next.js :3000   │     │  React+Vite:5173 │     │  (Gmail/etc)     │
└────────┬─────────┘     └────────┬─────────┘     └────────▲─────────┘
         │                        │                         │
         │  REST API              │  REST API               │ Emails
         ▼                        ▼                         │
┌─────────────────────────────────────────────────────────────────────┐
│                     Express API Server :4000                        │
│  ┌──────────┐ ┌───────────┐ ┌────────────┐ ┌────────────────────┐  │
│  │ Helmet   │ │   CORS    │ │ Rate Limit │ │  Cookie Parser     │  │
│  └──────────┘ └───────────┘ └────────────┘ └────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  Route → validate(Zod) → authenticate(JWT) → authorize(Role) │  │
│  │  → Controller → Service → Prisma/Redis → JSON Response       │  │
│  └───────────────────────────────────────────────────────────────┘  │
└────────┬────────────────────────────┬──────────────────────────────┘
         │                            │
         ▼                            ▼
┌──────────────────┐     ┌──────────────────┐
│  PostgreSQL 15   │     │  Redis 7         │
│  (12 models)     │     │  (JWT, cache)    │
└──────────────────┘     └──────────────────┘
```

### Request Pipeline

```
Client Request
  → Express Middleware (helmet, cors, morgan, json, cookieParser, rateLimit)
    → Route Matching
      → Zod Validation Middleware (body/query/params)
        → authenticate (JWT Bearer token → req.user)
          → authorize (...roles)
            → Controller (try/catch, calls service, sends response)
              → Service (business logic, Prisma queries, Redis caching)
                → Prisma ORM → PostgreSQL
  ← JSON Response { success, data, meta? } or { success: false, error: { code, message } }
```

### Authentication Flow

```
Register → bcrypt hash(12) → save User → generate verify token → Redis (24h TTL)
           → send verification email with link

Login → find user by email → bcrypt.compare → check status (not SUSPENDED/DELETED)
        → generate access token (JWT, 15m) + refresh token (JWT, 7d)
        → SHA-256 hash refresh token → store in Redis (key: refresh:{userId}, 7d TTL)
        → set refresh token as httpOnly secure cookie (path: /api/v1/auth/refresh)
        → return access token in response body

Refresh → read cookie → jwt.verify with REFRESH_SECRET
          → compare SHA-256 hash with Redis stored hash
          → generate new token pair → rotate refresh in Redis + cookie

Logout → delete refresh:{userId} from Redis → clear cookie
```

### Booking Flow (Atomic)

```
1. Check user.isEmailVerified === true
2. prisma.$transaction:
   a. Find unit → check unit.availability === 'AVAILABLE'
   b. Check unit.property.status === 'PUBLISHED'
   c. Update unit.availability → 'RESERVED'
   d. Create Booking with referenceNumber DYR-YYYYMMDD-XXXX
3. Send notification (non-fatal on failure)
4. Return booking with property + unit details
```

### Database Schema (12 Models, 8 Enums)

```
User ──< Booking >── Property ──< Unit
  │                     │           │
  │──< Favorite >───────┘           │──< UnitImage
  │──< Notification                 │──< Booking
  │──< AuditLog                     │
  │                   Property ──< PropertyImage
  │                   Property ──── Developer
  │                   Property ──── Location
  │
ContentPage (standalone)
AuditLog ──── User (optional)
```

**Enums:** `UserRole`, `UserStatus`, `PropertyType`, `PropertyStatus`, `UnitType`, `UnitAvailability`, `BookingStatus`, `NotificationType`

### Booking Status Transitions

```
PENDING ──→ CONFIRMED ──→ COMPLETED
   │             │
   └──→ CANCELLED ←─┘

(CANCELLED and COMPLETED are terminal states)
```

---

## 4. Key Decisions & Reasoning

### No User Avatar / Profile Photo

Avatars were **removed from the entire project** (schema, types, API, frontend, admin, docs). The project focuses on property discovery — user profile photos add complexity without value for the initial MVP.

### JWT Access + Refresh Token Pattern

- **Access token (15min):** Short-lived, stored in-memory on client, sent via `Authorization: Bearer` header
- **Refresh token (7d):** Stored as an **httpOnly, Secure, SameSite=Strict** cookie scoped to `/api/v1/auth/refresh` only. SHA-256 hash stored in Redis keyed by `refresh:{userId}`.
- **Why:** Prevents XSS from stealing tokens. The refresh cookie can't be read by JavaScript. SHA-256 hashing means even a Redis breach doesn't expose raw tokens.

### Prisma ORM Over Raw SQL

Prisma provides type-safe queries, auto-generated TypeScript types, migration management, and a clean API. Raw SQL (`$queryRaw`) is only used for PostgreSQL full-text search (tsvector) where Prisma lacks native support.

### Zod for Validation (Not Joi or class-validator)

Zod integrates seamlessly with TypeScript — inferred types (`z.infer<typeof schema>`) eliminate type duplication. It's lightweight and composable.

### Express Over Fastify/NestJS

Express is simpler, has the largest ecosystem, and is easier for junior developers to understand. The project doesn't need the additional abstraction of NestJS or the performance of Fastify at this scale.

### Redis for Multiple Concerns

Redis serves as: refresh token store, email verification token store, password reset token store, and general API cache. Single Redis instance, different key prefixes (`refresh:`, `emailverify:`, `pwdreset:`, `property:`, `search:`, `locations:all`, `developers:all`).

### Bilingual Fields (Not i18n Table)

Each model stores both languages inline (`title` + `titleAr`, `description` + `descriptionAr`). This avoids JOIN overhead and keeps queries simple. The frontend decides which field to display based on locale.

### Soft Delete for Users

Users are never hard-deleted. `status: "DELETED"` with PII erasure (email → `deleted_{id}@deleted.invalid`, phone → null, names → "Deleted User") preserves referential integrity for bookings and audit logs.

### Slug-Based Property URLs

Properties use URL-friendly slugs instead of UUIDs in public URLs for SEO benefits. Slugs are auto-generated from the English title using the `slugify()` utility.

### Atomic Booking with `$transaction`

Booking creation wraps the unit availability check + unit update + booking create in a single Prisma interactive transaction to prevent race conditions where two users book the same unit simultaneously.

---

## 5. File Structure

### Monorepo Layout

```
deyar/
├── PROJECT_REFERENCE.md          # This file
├── DEYAR _ Product Requirements Document.md
├── DEYAR _ Software Design Document _SDD_.md
├── DEYAR _ Technical Requirements Document _Prisma Edition_.md
├── DEYAR _ Technical Specification Document _TSD_.md
├── DEYAR_BRD.md
├── DEYAR_UI_UX_Requirements.md
├── package.json                  # Root package.json (workspace)
│
├── backend/                      # Express API (port 4000)
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── tsconfig.json
│   ├── BACKEND_TASKS.md
│   ├── prisma/
│   │   ├── schema.prisma         # 12 models, 8 enums
│   │   └── seed.ts               # 3 locations, 3 developers, 3 properties, 4 units, 4 pages, 3 users
│   └── src/
│       ├── app.ts                # Express app setup, middleware, route mounting
│       ├── server.ts             # HTTP server, graceful shutdown
│       ├── config/
│       │   ├── env.ts            # Zod-validated environment variables
│       │   ├── prisma.ts         # PrismaClient singleton
│       │   └── redis.ts          # ioredis singleton
│       ├── errors/
│       │   ├── AppError.ts       # Base error class (statusCode, code, isOperational)
│       │   ├── NotFoundError.ts  # 404
│       │   ├── ConflictError.ts  # 409
│       │   ├── UnauthorizedError.ts # 401
│       │   ├── ForbiddenError.ts # 403
│       │   └── ValidationError.ts # 400 + details
│       ├── middleware/
│       │   ├── authenticate.ts   # JWT verification, Express global req.user typing
│       │   ├── authorize.ts      # Role-based access control
│       │   ├── validate.ts       # Zod schema validation (body/query/params)
│       │   ├── rate-limit.ts     # Global + per-route rate limiters
│       │   └── error-handler.ts  # Global error handler (dev/prod modes)
│       ├── schemas/
│       │   ├── auth.schema.ts    # register, login, forgotPassword, resetPassword, verifyEmail, changePassword
│       │   ├── user.schema.ts    # updateProfile
│       │   ├── property.schema.ts # propertyQuery, createProperty, updateProperty, createUnit, updateUnit
│       │   ├── booking.schema.ts # createBooking, updateBookingStatus, bookingQuery
│       │   ├── developer.schema.ts # createDeveloper, updateDeveloper
│       │   └── page.schema.ts   # createPage, updatePage
│       ├── services/
│       │   ├── auth.service.ts   # register, login, verifyEmail, forgotPassword, resetPassword, refresh, logout
│       │   ├── user.service.ts   # getProfile, updateProfile, changePassword, softDelete
│       │   ├── property.service.ts # listPublic (filter/sort/paginate), getBySlug, create, update, archive
│       │   ├── booking.service.ts # create (atomic), listByUser, getOne, cancel, updateStatus (admin)
│       │   ├── favorite.service.ts # list, add, remove
│       │   ├── notification.service.ts # createBookingNotification (bilingual), list, markRead, markAllRead
│       │   ├── email.service.ts  # sendVerificationEmail, sendPasswordResetEmail, sendBookingCreatedEmail
│       │   ├── cache.service.ts  # get, set, del, delPattern, wrap (cache-aside with graceful degradation)
│       │   ├── audit-log.service.ts # log (action, entityType, entityId, details, ip, userId)
│       │   └── image.service.ts  # PLACEHOLDER — Phase 5 (S3 + Sharp pipeline)
│       ├── controllers/
│       │   ├── auth.controller.ts
│       │   ├── property.controller.ts
│       │   ├── booking.controller.ts
│       │   ├── favorite.controller.ts
│       │   ├── notification.controller.ts
│       │   ├── user.controller.ts
│       │   └── admin/
│       │       ├── admin-user.controller.ts
│       │       ├── admin-property.controller.ts  # includes unit + image management
│       │       ├── admin-booking.controller.ts
│       │       ├── admin-developer.controller.ts
│       │       ├── admin-page.controller.ts
│       │       └── admin-analytics.controller.ts
│       ├── routes/
│       │   ├── index.ts          # /health, /locations, /developers, /pages/:slug, /search
│       │   ├── auth.routes.ts
│       │   ├── property.routes.ts
│       │   ├── booking.routes.ts
│       │   ├── favorite.routes.ts
│       │   ├── notification.routes.ts
│       │   ├── user.routes.ts
│       │   └── admin/
│       │       ├── admin-user.routes.ts
│       │       ├── admin-property.routes.ts
│       │       ├── admin-booking.routes.ts
│       │       ├── admin-developer.routes.ts
│       │       ├── admin-page.routes.ts
│       │       └── admin-analytics.routes.ts
│       └── utils/
│           ├── api-response.ts   # sendSuccess<T>(), sendError()
│           ├── generate-booking-ref.ts # DYR-YYYYMMDD-XXXX
│           └── slug.ts           # slugify()
│
├── frontend/                     # Next.js customer app (port 3000)
│   ├── package.json
│   ├── next.config.mjs
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   ├── FRONTEND_TASKS.md
│   └── src/
│       ├── app/                  # Next.js App Router pages
│       │   ├── layout.tsx
│       │   ├── page.tsx          # Homepage
│       │   ├── globals.css
│       │   ├── about/
│       │   ├── contact/
│       │   ├── dashboard/
│       │   ├── developers/
│       │   ├── faq/
│       │   ├── forgot-password/
│       │   ├── login/
│       │   ├── privacy/
│       │   ├── properties/
│       │   ├── register/
│       │   ├── search/
│       │   └── terms/
│       ├── components/
│       │   ├── booking/
│       │   ├── common/
│       │   ├── property/
│       │   ├── search/
│       │   └── ui/
│       ├── hooks/
│       ├── lib/
│       │   ├── api-client.ts
│       │   ├── api.ts
│       │   ├── constants.ts
│       │   ├── dummy-data.ts
│       │   └── utils.ts
│       ├── messages/
│       │   ├── ar.json
│       │   └── en.json
│       ├── stores/
│       │   ├── auth-store.ts
│       │   ├── favorites-store.ts
│       │   └── search-store.ts
│       └── types/
│
├── admin/                        # React admin panel (port 5173)
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── ADMIN_TASKS.md
│   └── src/
│       ├── App.tsx
│       ├── router.tsx
│       ├── theme.ts
│       ├── components/
│       │   ├── common/           # ConfirmDialog, ImageUploader, PageHeader, StatusChip
│       │   ├── dashboard/        # StatsCard, BookingTrendChart, PopularPropertiesChart, UserGrowthChart
│       │   └── layout/           # AdminHeader, Sidebar, AdminLayout
│       ├── hooks/
│       │   ├── use-admin-auth.ts
│       │   └── use-queries.ts    # TanStack Query hooks for all entities
│       ├── pages/                # All 13 admin pages
│       ├── services/             # API service modules for each entity
│       ├── stores/
│       │   ├── auth-store.ts
│       │   └── ui-store.ts
│       └── types/
```

---

## 6. Setup & Installation

### Prerequisites

- **Node.js** >= 20
- **PostgreSQL** 15
- **Redis** 7
- **npm** (comes with Node.js)

### Backend Setup

```bash
cd backend

# 1. Install dependencies
npm install

# 2. Copy environment file and fill in values
cp .env.example .env

# 3. Generate Prisma client
npx prisma generate

# 4. Run database migrations
npx prisma migrate dev --name init

# 5. Seed the database
npx prisma db seed

# 6. Start development server
npm run dev
```

### Environment Variables (Backend)

```env
# Required
PORT=4000
NODE_ENV=development
DATABASE_URL="postgresql://user:password@localhost:5432/deyar?schema=public"
REDIS_URL="redis://localhost:6379"
JWT_ACCESS_SECRET=<min-32-char-random-string>
JWT_REFRESH_SECRET=<min-32-char-random-string>
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM="DEYAR <noreply@deyar.com>"

# Optional (defaults shown)
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
FRONTEND_URL=http://localhost:3000
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX=100

# Phase 5 (optional for now)
S3_BUCKET=deyar-media
S3_REGION=eu-south-1
S3_ACCESS_KEY=...
S3_SECRET_KEY=...
S3_ENDPOINT=http://localhost:9000
CDN_BASE_URL=https://cdn.deyar.com
SENTRY_DSN=
```

### Customer Frontend Setup

```bash
cd frontend
npm install
npm run dev    # starts on http://localhost:3000
```

### Admin Panel Setup

```bash
cd admin
npm install
npm run dev    # starts on http://localhost:5173
```

### NPM Scripts (Backend)

| Script      | Command                                | Description                |
| ----------- | -------------------------------------- | -------------------------- |
| `dev`       | `nodemon --exec ts-node src/server.ts` | Dev server with hot reload |
| `build`     | `tsc`                                  | Compile TypeScript         |
| `start`     | `node dist/server.js`                  | Run production build       |
| `lint`      | `eslint src/`                          | Run ESLint                 |
| `typecheck` | `tsc --noEmit`                         | Type check without emit    |
| `test`      | `jest --coverage`                      | Run tests (Phase 5)        |

### Seed Test Credentials

| Role        | Email                | Password     |
| ----------- | -------------------- | ------------ |
| SUPER_ADMIN | superadmin@deyar.com | Admin123!    |
| ADMIN       | admin@deyar.com      | Admin123!    |
| CUSTOMER    | ahmed@example.com    | Customer123! |

---

## 7. Features & Modules

### 7.1 Authentication System

- **Register** with Egyptian phone validation, password strength rules (8+ chars, uppercase, lowercase, digit)
- **Email verification** via token link (24h TTL in Redis)
- **Login** returns JWT access token + httpOnly refresh cookie
- **Refresh** with token rotation and SHA-256 Redis hash comparison
- **Logout** clears refresh token from Redis and cookie
- **Forgot/reset password** with SHA-256 hashed token in Redis (1h TTL)
- **Change password** (authenticated, verifies current password)
- **Rate limiting**: Login (5/15min), Register (3/1hr), Forgot Password (3/1hr)

### 7.2 Property Browsing

- **List properties** with filters: type, city, district, developer, price range, bedrooms, bathrooms, area range
- **Sort**: newest, price-asc, price-desc, area-desc (uses Prisma aggregate ordering on units)
- **Pagination**: page + limit (max 50)
- **Detail by slug**: full property with developer, location, images, units (Redis cached 120s)
- **Full-text search**: PostgreSQL `to_tsvector` + `plainto_tsquery` across title, titleAr, description, descriptionAr, city, cityAr, district, districtAr. Results cached in Redis (180s)

### 7.3 Booking System

- **Create booking**: Requires email verification. Atomic `$transaction` checks unit availability, reserves unit, generates `DYR-YYYYMMDD-XXXX` reference
- **List user bookings**: Paginated with status filter
- **View booking detail**: Includes full property with images, location, developer
- **Cancel booking**: Only PENDING bookings, releases unit back to AVAILABLE (atomic)
- **Status machine**: PENDING → CONFIRMED → COMPLETED, with CANCELLED allowed from PENDING or CONFIRMED

### 7.4 Favorites

- **Add/remove** properties to favorites (unique constraint per user+property)
- **List** favorites with property thumbnail, developer, location

### 7.5 Notifications

- **In-app bilingual notifications** for booking events (created, confirmed, cancelled)
- **Mark read** (single or all)
- **Paginated list** sorted by unread first, then newest

### 7.6 User Profile

- **View profile** (excludes passwordHash)
- **Update** firstName, lastName, phone
- **Change password** with current password verification
- **Delete account** (soft delete with PII erasure)

### 7.7 Admin — User Management

- **List users** with search (name/email), filter by status/role, pagination
- **View user detail** with booking/favorite counts
- **Update user status** (ACTIVE, SUSPENDED, DELETED) with audit logging

### 7.8 Admin — Property & Unit Management

- **Full CRUD** for properties with Zod validation
- **Unit management**: create, update, delete units under a property
- **Image management**: upload (multer, Phase 5 S3), delete, reorder
- **Archive** instead of hard delete (cache invalidation on change)

### 7.9 Admin — Booking Management

- **List all bookings** with status filter, pagination
- **Update status** with admin notes and cancellation reason
- **Automatic notifications** to customer on status change
- **Audit logging** for every status change

### 7.10 Admin — Developer Management

- **Full CRUD** with bilingual fields (name/nameAr, description/descriptionAr)
- **Logo URL** support
- **Cache invalidation** on changes

### 7.11 Admin — Content Pages

- **Upsert** pages by slug (about, faq, terms, privacy)
- **Bilingual** title/content with publish toggle

### 7.12 Admin — Analytics

- **Summary KPIs**: total users, total properties, total bookings, active bookings
- **Booking trends**: grouped by date for last N days
- **Popular properties**: top 10 by booking count
- **User growth**: new customer registrations by date

### 7.13 Public APIs

- **Health check**: PostgreSQL + Redis connectivity check
- **Locations**: All locations (cached 1 hour)
- **Developers**: All developers with property count (cached 1 hour)
- **Developer detail**: Single developer with published properties
- **Content pages**: Published pages by slug

---

## 8. APIs & Integrations

### API Base URL

```
http://localhost:4000/api/v1
```

### Public Endpoints (No Auth)

| Method | Path                      | Description                      |
| ------ | ------------------------- | -------------------------------- |
| GET    | `/health`                 | Health check (DB + Redis status) |
| GET    | `/locations`              | All locations (cached)           |
| GET    | `/developers`             | All developers (cached)          |
| GET    | `/developers/:id`         | Developer detail + properties    |
| GET    | `/pages/:slug`            | Published content page           |
| GET    | `/search?q=&page=&limit=` | Full-text property search        |
| GET    | `/properties?filters...`  | Property listing with filters    |
| GET    | `/properties/:slug`       | Property detail by slug          |

### Auth Endpoints

| Method | Path                    | Rate Limit | Description         |
| ------ | ----------------------- | ---------- | ------------------- |
| POST   | `/auth/register`        | 3/hr       | Create account      |
| POST   | `/auth/login`           | 5/15min    | Login               |
| POST   | `/auth/logout`          | —          | Logout (auth)       |
| POST   | `/auth/refresh`         | —          | Refresh tokens      |
| POST   | `/auth/verify-email`    | —          | Verify email token  |
| POST   | `/auth/forgot-password` | 3/hr       | Request reset email |
| POST   | `/auth/reset-password`  | —          | Reset with token    |

### Customer Endpoints (Auth Required)

| Method | Path                      | Description         |
| ------ | ------------------------- | ------------------- |
| GET    | `/me`                     | Get profile         |
| PUT    | `/me`                     | Update profile      |
| PUT    | `/me/password`            | Change password     |
| DELETE | `/me`                     | Soft delete account |
| GET    | `/bookings`               | List my bookings    |
| POST   | `/bookings`               | Create booking      |
| GET    | `/bookings/:id`           | Get booking detail  |
| DELETE | `/bookings/:id`           | Cancel booking      |
| GET    | `/favorites`              | List favorites      |
| POST   | `/favorites`              | Add favorite        |
| DELETE | `/favorites/:propertyId`  | Remove favorite     |
| GET    | `/notifications`          | List notifications  |
| PUT    | `/notifications/read-all` | Mark all read       |
| PUT    | `/notifications/:id/read` | Mark one read       |

### Admin Endpoints (Auth + ADMIN/SUPER_ADMIN Role)

| Method | Path                                    | Description               |
| ------ | --------------------------------------- | ------------------------- |
| GET    | `/admin/users`                          | List users                |
| GET    | `/admin/users/:id`                      | Get user                  |
| PATCH  | `/admin/users/:id/status`               | Update user status        |
| GET    | `/admin/properties`                     | List properties           |
| POST   | `/admin/properties`                     | Create property           |
| GET    | `/admin/properties/:id`                 | Get property              |
| PUT    | `/admin/properties/:id`                 | Update property           |
| DELETE | `/admin/properties/:id`                 | Archive property          |
| POST   | `/admin/properties/:id/images`          | Upload images (Phase 5)   |
| DELETE | `/admin/properties/:id/images/:imageId` | Delete image              |
| PUT    | `/admin/properties/:id/images/reorder`  | Reorder images            |
| GET    | `/admin/properties/:id/units`           | List units                |
| POST   | `/admin/properties/:id/units`           | Create unit               |
| PUT    | `/admin/properties/:id/units/:unitId`   | Update unit               |
| DELETE | `/admin/properties/:id/units/:unitId`   | Delete unit               |
| GET    | `/admin/bookings`                       | List bookings             |
| PATCH  | `/admin/bookings/:id/status`            | Update booking status     |
| GET    | `/admin/developers`                     | List developers           |
| POST   | `/admin/developers`                     | Create developer          |
| GET    | `/admin/developers/:id`                 | Get developer             |
| PUT    | `/admin/developers/:id`                 | Update developer          |
| DELETE | `/admin/developers/:id`                 | Delete developer          |
| GET    | `/admin/pages`                          | List content pages        |
| GET    | `/admin/pages/:slug`                    | Get page                  |
| PUT    | `/admin/pages/:slug`                    | Upsert page               |
| GET    | `/admin/analytics/summary`              | Dashboard KPIs            |
| GET    | `/admin/analytics/booking-trends`       | Booking trends chart data |
| GET    | `/admin/analytics/popular-properties`   | Top 10 properties         |
| GET    | `/admin/analytics/user-growth`          | User registration trends  |

### Standard API Response Format

```json
// Success
{
  "success": true,
  "data": { ... },
  "meta": {                    // only for paginated responses
    "page": 1,
    "limit": 12,
    "total": 150,
    "totalPages": 13
  }
}

// Error
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Property not found",
    "details": { ... }          // optional, for validation errors
  }
}
```

### Error Codes

| Code                    | HTTP | When                          |
| ----------------------- | ---- | ----------------------------- |
| `VALIDATION_ERROR`      | 400  | Zod validation fails          |
| `UNAUTHORIZED`          | 401  | Missing/invalid/expired token |
| `FORBIDDEN`             | 403  | Insufficient role             |
| `NOT_FOUND`             | 404  | Resource doesn't exist        |
| `CONFLICT`              | 409  | Duplicate (email, favorite)   |
| `UNIT_UNAVAILABLE`      | 409  | Unit already reserved/sold    |
| `RATE_LIMIT_EXCEEDED`   | 429  | Too many requests             |
| `INTERNAL_SERVER_ERROR` | 500  | Unhandled error               |

### Third-Party Integrations

| Service           | Purpose                                      | Status      |
| ----------------- | -------------------------------------------- | ----------- |
| SMTP (Nodemailer) | Verification, password reset, booking emails | Implemented |
| AWS S3 / MinIO    | Image storage + CDN delivery                 | Phase 5     |
| Sharp             | Image resize, WebP conversion, LQIP          | Phase 5     |
| Sentry            | Error tracking and monitoring                | Phase 5     |
| Leaflet           | Property location maps (frontend)            | TODO        |

---

## 9. Conventions & Rules

### Code Organization

- **Route → validate → authenticate → authorize → Controller → Service → Prisma**
- Controllers handle HTTP (req/res), services handle business logic, services call Prisma
- Controllers wrap all logic in `try/catch` and call `next(err)` on failure
- Services throw typed errors (`NotFoundError`, `ConflictError`, etc.)
- Never import Prisma directly in controllers (use services or keep in service layer)
  - Exception: admin controllers may use `prisma` directly for simple queries

### Naming Conventions

| Element            | Convention           | Example                                  |
| ------------------ | -------------------- | ---------------------------------------- |
| Files              | kebab-case           | `auth.service.ts`, `rate-limit.ts`       |
| Admin files        | prefixed `admin-`    | `admin-user.controller.ts`               |
| Schemas            | camelCase + `Schema` | `registerSchema`, `createPropertySchema` |
| Inferred types     | PascalCase + `Input` | `RegisterInput`, `CreateBookingInput`    |
| Services           | camelCase object     | `authService.login()`                    |
| Controllers        | camelCase object     | `authController.login()`                 |
| Error classes      | PascalCase + `Error` | `NotFoundError`, `ConflictError`         |
| Redis keys         | prefix:identifier    | `refresh:{userId}`, `property:{slug}`    |
| Booking references | `DYR-YYYYMMDD-XXXX`  | `DYR-20260323-AB1F`                      |
| Env vars           | UPPER_SNAKE_CASE     | `JWT_ACCESS_SECRET`                      |

### Bilingual Pattern

Every user-facing text field has two columns:

- `title` (English) + `titleAr` (Arabic)
- `description` (English) + `descriptionAr` (Arabic)
- `message` (English) + `messageAr` (Arabic)

The frontend reads the appropriate field based on the current locale.

### Validation Rules

- **Egyptian phone**: `/^\+20[0-9]{10}$/`
- **Password**: min 8 chars, at least 1 uppercase, 1 lowercase, 1 digit
- **Pagination**: `page` int > 0 (default 1), `limit` int > 0 max 50
- **UUIDs**: validated with `z.string().uuid()` where IDs come from clients
- **Slugs**: content pages limited to `["about", "faq", "terms", "privacy"]`

### Security Rules

- All passwords hashed with bcrypt, **cost factor 12**
- Passwords and tokens are **never logged**
- Refresh tokens stored as **SHA-256 hashes** in Redis
- `helmet()` applied globally for HTTP security headers
- Rate limiting on auth-sensitive endpoints
- CORS limited to configured origins with `credentials: true`
- Cookies: `httpOnly`, `secure` (production), `sameSite: strict`
- Error details hidden in production (500 shows generic message)
- Forgot password always returns success to **prevent email enumeration**
- Admin routes require `authenticate` + `authorize("ADMIN", "SUPER_ADMIN")`

### Caching Strategy

| Key Pattern           | TTL    | Invalidation                                |
| --------------------- | ------ | ------------------------------------------- |
| `property:{slug}`     | 120s   | On property update/archive                  |
| `search:{hash}`       | 180s   | On property archive (delPattern `search:*`) |
| `locations:all`       | 3600s  | Manual                                      |
| `developers:all`      | 3600s  | On developer create/update/delete           |
| `refresh:{userId}`    | 7 days | On logout, new login                        |
| `emailverify:{token}` | 24h    | On successful verification                  |
| `pwdreset:{hash}`     | 1h     | On successful reset                         |

`cacheService.wrap()` implements cache-aside with graceful degradation — if Redis is down, it falls back to the database directly.

---

## 10. Current Progress

### Backend — Code Complete, Pending Integration

| Component                 | Status      | Files | Notes                                                              |
| ------------------------- | ----------- | ----- | ------------------------------------------------------------------ |
| Project config            | ✅ Complete | 4     | package.json, tsconfig, .env.example, .gitignore                   |
| Prisma schema             | ✅ Complete | 1     | 12 models, 8 enums, all indexes                                    |
| Prisma seed               | ✅ Complete | 1     | 3 locations, 3 developers, 3 properties, 4 units, 4 pages, 3 users |
| Config (env/prisma/redis) | ✅ Complete | 3     | Zod-validated env, singletons                                      |
| Error classes             | ✅ Complete | 6     | Base + 5 typed HTTP errors                                         |
| Utilities                 | ✅ Complete | 3     | API response, booking ref, slugify                                 |
| Middleware                | ✅ Complete | 5     | Auth, RBAC, validation, rate-limit, error handler                  |
| Zod schemas               | ✅ Complete | 6     | All entities validated                                             |
| Services                  | ✅ Complete | 10    | 9 implemented + 1 placeholder (image)                              |
| Controllers               | ✅ Complete | 12    | 6 public/customer + 6 admin                                        |
| Routes                    | ✅ Complete | 13    | 7 public/customer + 6 admin                                        |
| Image pipeline (S3)       | ⏳ Phase 5  | 1     | Placeholder only                                                   |
| Testing suite             | ⏳ Phase 5  | 0     | Not started                                                        |
| Sentry integration        | ⏳ Phase 5  | 0     | Not started                                                        |

**Backend total: ~63 files scaffolded with full implementation code.**

### Admin Panel

| Phase               | Status      | Progress |
| ------------------- | ----------- | -------- |
| 1. Foundation       | ✅ Complete | 8/8      |
| 2. Types & Services | ✅ Complete | 9/9      |
| 3. Hooks            | ✅ Complete | 8/8      |
| 4. Layout           | ✅ Complete | 3/3      |
| 5. Components       | ✅ Complete | 8/8      |
| 6. Pages            | ✅ Complete | 13/13    |
| 7. Enhancements     | ⏳ TODO     | 0/12     |
| 8. Security & Perf  | ⏳ TODO     | 0/6      |
| 9. Testing          | ⏳ TODO     | 0/11     |
| 10. Deployment      | ⏳ TODO     | 0/5      |

**Admin total: 49/83 tasks complete.**

### Customer Frontend

| Category            | Status      | Progress |
| ------------------- | ----------- | -------- |
| Setup & Config      | 🟡 Partial  | 2/7      |
| Core Infrastructure | ✅ Complete | 10/10    |
| Layout & Common     | 🟡 Partial  | 5/10     |
| UI Components       | 🟡 Partial  | 3/9      |
| Property Components | 🟡 Partial  | 4/9      |
| Search & Filter     | 🟡 Partial  | 2/6      |
| Booking Components  | 🟡 Partial  | 2/3      |
| Public Pages        | 🟡 Partial  | 11/12    |
| Auth Pages          | 🟡 Partial  | 3/5      |
| Dashboard Pages     | 🟡 Partial  | 4/5      |
| SEO & Performance   | ⏳ TODO     | 0/7      |
| i18n                | ⏳ TODO     | 0/5      |
| Testing             | ⏳ TODO     | 0/5      |

**Frontend total: 46/93 tasks complete.**

---

## 11. Known Issues & Notes

### Critical — Must Fix Before Running

1. **`npm install` fails with `ENOSPC`** — The dev machine is out of disk space. Free up space and run `npm install` again. This is an environment issue, not a code issue.

2. **Prisma client not generated** — After `npm install`, run `npx prisma generate` to generate the TypeScript client from the schema. Without this, all `@prisma/client` imports will fail.

3. **No database migration exists yet** — Run `npx prisma migrate dev --name init` to create the initial migration and apply the schema to PostgreSQL.

### Code Quality Notes (Reviewed & Fixed)

These issues were found during the code review and have already been fixed:

| Issue                                          | File                          | Fix Applied                                 |
| ---------------------------------------------- | ----------------------------- | ------------------------------------------- |
| City + district filters overwrote each other   | `property.service.ts`         | Merged into single location object          |
| Price/bedrooms/bathrooms/area filters unused   | `property.service.ts`         | Added `units: { some: ... }` filtering      |
| Sort by price used `_count` instead of price   | `property.service.ts`         | Changed to `_min`/`_max` aggregate ordering |
| Search pagination total was wrong              | `routes/index.ts`             | Added separate `COUNT(*)` raw query         |
| COMPLETED status sent CANCELLED notification   | `admin-booking.controller.ts` | Added proper ternary with null guard        |
| Cancellation not atomic in updateStatus        | `booking.service.ts`          | Wrapped in `$transaction`                   |
| `FRONTEND_URL` missing from env schema         | `config/env.ts`               | Added with default `http://localhost:3000`  |
| `email.service.ts` used `process.env` directly | `email.service.ts`            | Changed to validated `env.FRONTEND_URL`     |
| Spread type error with `&&` pattern            | `api-response.ts`             | Changed to ternary `? {} : {}`              |
| Inline slug logic duplicated utility           | `property.service.ts`         | Imported `slugify()` from utils             |
| No `.gitignore` for backend                    | —                             | Created `.gitignore`                        |

### Things to Be Aware Of

- **`redis.ts`** uses `process.env.REDIS_URL!` directly instead of the validated `env.REDIS_URL`. This is intentional — Redis is imported before env.ts validates variables in some import chains. If you refactor import order, you can switch to `env.REDIS_URL`.

- **`slug.ts`** does not handle Arabic text. If Arabic titles are used for slugs, a more sophisticated transliteration library would be needed. Currently, only English titles generate slugs.

- **`image.service.ts`** is a **placeholder** that throws `"Not yet implemented"`. Do not call it until Phase 5 work is done (S3 + Sharp pipeline). The `uploadImages` endpoint in admin-property returns a static message.

- **No test files exist yet**. Testing is Phase 5 (Jest + Supertest, target 80%+ coverage).

- **The `contactInfo` field** on the `Developer` model is typed as `String?` in the schema but the Zod schema uses `z.record(z.unknown()).optional()` — this means Prisma expects a string but validation passes objects. If using structured contact info, change the Prisma type to `Json?`.

- **Admin panel and frontend** are currently using **dummy data** / have their own API clients that need to be pointed at the real backend once it's running.

---

> **For detailed task breakdowns, refer to:**
>
> - `backend/BACKEND_TASKS.md` — 5-phase backend development plan
> - `admin/ADMIN_TASKS.md` — 10-phase admin panel plan
> - `frontend/FRONTEND_TASKS.md` — Frontend task inventory
