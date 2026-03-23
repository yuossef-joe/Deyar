# DEYAR — Technical Requirements Document (Prisma Edition)

### TL;DR

DEYAR is a bilingual (Arabic/English) real estate discovery and booking platform for the Egyptian market. This Technical Requirements Document defines the complete architecture, Prisma-based data layer, API contracts, frontend specifications, and deployment strategy for a Docker-free, three-tier application. The system uses Next.js for the customer website, React+Vite for the admin dashboard, Express+Prisma for the backend API, and PostgreSQL+Redis for data persistence and caching — all managed locally or via cloud services with no containerization.

---

## Goals

### Business Goals

1. **Launch MVP in 10 weeks** with full property browsing, unit-level booking, and admin management capabilities

2. **Achieve sub-2s API response times (p95)** and Core Web Vitals compliance to maximize SEO ranking on Egyptian search engines

3. **Support 500+ concurrent users** at launch with horizontal scalability for 10× growth without re-architecture

4. **Reduce developer onboarding time by 60%** by using Prisma as the sole ORM — eliminating raw SQL migrations and Docker dependencies

5. **Deliver bilingual AR/EN experience** with full RTL support to capture the entire Egyptian market from day one

### User Goals

1. **Customers** can discover properties with rich filters (type, city, price, bedrooms, developer) and view unit-level details with floor plans and payment plans

2. **Customers** can book units in 4 steps (select unit → fill details → confirm → receive confirmation) with real-time availability status

3. **Admins** can manage the full property lifecycle (DRAFT → PUBLISHED → ARCHIVED) with image uploads, unit management, and booking status tracking from a single dashboard

4. **Super Admins** can access system configuration, user management, analytics, and audit logs for full operational visibility

5. **All users** experience fast page loads (<3s), responsive layouts across all devices, and seamless language switching between Arabic and English

### Non-Goals

1. **Online payment processing** — Phase 1 handles booking reservations only; payment gateway integration is deferred to a future phase

2. **Mobile native applications** — The customer website is fully responsive and PWA-ready, but dedicated iOS/Android apps are out of scope

3. **Real-time chat or messaging** — Communication between customers and admins/developers is handled via email notifications, not in-app messaging

---

## User Stories

**Customer (Registered User)**

- As a **Customer**, I want to browse properties by city, type, and price range, so that I can find homes that match my budget and preferences

- As a **Customer**, I want to view detailed unit information including floor plans, amenities, and payment plans, so that I can make an informed booking decision

- As a **Customer**, I want to book a unit online in a few simple steps, so that I can reserve my preferred unit without visiting an office

- As a **Customer**, I want to save properties to my favorites, so that I can compare and revisit them later

- As a **Customer**, I want to receive email and in-app notifications about my booking status, so that I stay informed throughout the process

**Anonymous Visitor**

- As a **Visitor**, I want to search and browse all published properties without creating an account, so that I can explore the market freely

- As a **Visitor**, I want to switch between Arabic and English at any time, so that I can use the platform in my preferred language

**Admin**

- As an **Admin**, I want to create and manage property listings with images, units, and pricing, so that the catalog stays accurate and up to date

- As an **Admin**, I want to view and update booking statuses (confirm, cancel, complete), so that I can process customer reservations efficiently

- As an **Admin**, I want to view analytics dashboards showing user growth, booking trends, and revenue indicators, so that I can make data-driven decisions

**Super Admin**

- As a **Super Admin**, I want to manage user accounts (activate, suspend, delete), so that I can maintain platform integrity

- As a **Super Admin**, I want to view audit logs of all admin actions, so that I can ensure accountability and compliance

---

## Functional Requirements

- **Authentication & User Management** (Priority: **P0 — Critical**)
  - **Registration:** Email/password registration with Zod validation, bcrypt hashing (salt 12), email verification via token link

  - **Login/Logout:** JWT access token (15 min) + refresh token (7 days, httpOnly cookie), secure logout with token invalidation

  - **Password Management:** Forgot password flow with time-limited reset tokens via email, change password for authenticated users

  - **Profile Management:** Update name, phone; view booking history and favorites

  - **RBAC:** Three roles (CUSTOMER, ADMIN, SUPER_ADMIN) enforced via middleware on every protected route

- **Property & Unit Management** (Priority: **P0 — Critical**)
  - **Property CRUD:** Full create/read/update/delete for properties via Prisma, including bilingual title/description, type, status lifecycle (DRAFT → PUBLISHED → ARCHIVED), amenities as JSON, featured flag

  - **Unit CRUD:** Units linked to properties with type (APARTMENT, VILLA, OFFICE, SHOP, STUDIO, DUPLEX, PENTHOUSE, TOWNHOUSE), availability status, pricing, floor plans, payment plans as JSON

  - **Image Pipeline:** Multi-image upload per property/unit via Multer → Sharp (resize, compress, WebP, LQIP thumbnail) → S3 → CDN URL stored via Prisma

  - **Developer & Location Management:** CRUD for developers and locations with bilingual names, logos, contact info, and geographic coordinates

- **Search & Discovery** (Priority: **P0 — Critical**)
  - **Full-Text Search:** PostgreSQL tsvector+tsquery via `Prisma.$queryRaw` on title, description, location fields

  - **Filtered Browsing:** Query parameters for propertyType, unitType, city, district, minPrice, maxPrice, bedrooms, bathrooms, areaSqm, developer, availability

  - **Sorting & Pagination:** Whitelist-based sort fields, offset pagination with `?page=1&limit=20`, total count in response

  - **Autocomplete:** Redis-cached search suggestions updated on property publish events

- **Booking System** (Priority: **P0 — Critical**)
  - **Booking Creation:** 4-step flow — select unit → enter customer details → confirm → receive booking reference; validates unit availability via Prisma transaction

  - **Booking Management:** Customers view/cancel their bookings; Admins confirm, cancel (with reason), or complete bookings

  - **Conflict Resolution:** Prisma transactions with row-level locking to prevent double-booking of the same unit

- **Notification System** (Priority: **P1 — High**)
  - **Email Notifications:** Booking created/confirmed/cancelled, password reset, email verification, account suspended — bilingual templates via MJML/React Email

  - **In-App Notifications:** Stored in Notification model via Prisma, polled every 30s (Phase 1), badge count in header

  - **Admin Alerts:** New user registration, new booking notifications

- **Content Management** (Priority: **P1 — High**)
  - **Content Pages:** Admin-managed bilingual pages (About, Terms, Privacy, FAQ) with slug-based routing and publish/unpublish control

- **Analytics & Audit** (Priority: **P2 — Medium**)
  - **Dashboard Widgets:** Total users, active listings, pending bookings, revenue indicator, booking/user growth charts

  - **Audit Logging:** All admin actions logged to AuditLog model with userId, action, entityType, entityId, details JSON, IP address

- **Favorites** (Priority: **P1 — High**)
  - **Save/Remove:** Toggle favorite on any property, unique constraint per user+property pair, view all favorites in dashboard

---

## User Experience

**Entry Point & First-Time User Experience**

- Visitors land on the DEYAR homepage at `deyar.com` (Arabic RTL by default) or `deyar.com/en` (English LTR) — language detected from browser locale or URL prefix

- Homepage displays hero search bar with city/type/price filters, featured properties carousel (ISR 60s), and developer showcase

- No account required to browse — registration prompt appears only when user attempts to book or save a favorite

- Registration takes <60s: email, password, first name, last name → verification email sent → user can proceed immediately while unverified (booking requires verification)

**Core Experience**

- **Step 1:** User searches for properties using the search bar or navigates to `/properties`
  - Search bar supports autocomplete (Redis-cached suggestions appear after 2 characters)

  - Filter panel on listings page: property type, city, district, price range slider, bedrooms, developer dropdown

  - Results rendered server-side (SSR) with pagination (20 per page), sort by price/date/relevance

  - Each property card shows cover image, title, location, price range, unit count, developer logo

- **Step 2:** User clicks a property card → navigated to `/properties/[slug]` (ISR 30s)
  - Full image gallery with lightbox, bilingual description, amenities grid, location map (Leaflet/Google Maps), developer info

  - Unit listing table below: unit number, type, bedrooms, bathrooms, area, floor, price, availability badge

  - Available units have a "Book Now" button; Reserved/Sold units are greyed out

- **Step 3:** User clicks "Book Now" on an available unit → navigated to `/properties/[slug]/[unitId]`
  - Unit detail page: floor plan image, payment plan breakdown (JSON rendered as table), full specifications

  - Booking form: customer name (pre-filled if logged in), email, phone (Saudi format validation), optional notes

  - "Confirm Booking" button triggers POST `/api/v1/bookings` with Prisma transaction checking unit availability

  - On success: booking reference displayed, confirmation email sent, unit status updated to RESERVED

  - On failure (unit no longer available): clear error message with suggestion to browse similar units

- **Step 4:** User views booking in dashboard at `/dashboard/bookings`
  - Booking card shows reference number, property/unit details, status badge (PENDING/CONFIRMED/CANCELLED/COMPLETED), dates

  - Cancel button available for PENDING bookings with confirmation modal and optional reason field

- **Step 5:** User manages favorites at `/dashboard/favorites`
  - Grid of saved properties with remove button, click to navigate to property detail

**Advanced Features & Edge Cases**

- Concurrent booking attempts on the same unit: Prisma `$transaction` with serializable isolation level; second user receives "Unit is no longer available" error

- Expired JWT during booking flow: silent refresh via refresh token cookie; if refresh fails, redirect to login with return URL preserved

- Image upload failures: retry with exponential backoff, fallback placeholder image displayed

- Search with zero results: display "No properties match your criteria" with suggestions to broaden filters

- Network errors: toast notifications with retry options, offline-aware form state preservation

**UI/UX Highlights**

- Arabic RTL layout as default with `dir="rtl"` on `<html>`, mirrored navigation, and proper Arabic typography (Noto Sans Arabic)

- Responsive breakpoints: Mobile (0–639px single column), Tablet (640–1023px two column), Desktop (1024–1279px sidebar+content), Large (1280px+ full layout)

- Color contrast AA compliant, focus indicators on all interactive elements, keyboard navigation support

- Skeleton loading states on all data-dependent components, optimistic UI updates on favorite toggle

- Image lazy loading with LQIP (Low-Quality Image Placeholder) blur-up effect

- Form validation inline with Zod schemas shared between frontend and backend

---

## Narrative

Khalid, a 32-year-old software engineer in Riyadh, has been searching for his first apartment for weeks. He's visited multiple real estate offices, browsed outdated listing websites, and made phone calls that went unanswered. The process has been fragmented and frustrating — prices are unclear, availability is unreliable, and nothing is available in Arabic with the detail he needs.

One evening, Khalid discovers DEYAR through a Google search. The site loads instantly in Arabic, and the homepage immediately presents a search bar. He types "شقة الرياض" and filters by 2-bedroom apartments under 800,000 SAR. Within seconds, 15 results appear with high-quality images, exact pricing, and real-time availability. He clicks on a development in Al-Narjis district, browses the image gallery, examines the floor plan for Unit 304, and reviews the payment plan breakdown.

Convinced, Khalid clicks "احجز الآن" (Book Now), enters his details, and confirms. A booking reference appears on screen, and a confirmation email arrives in both Arabic and English. The next morning, the developer's admin confirms the booking through the DEYAR dashboard, and Khalid receives an instant notification.

What took weeks of frustration now took 10 minutes. DEYAR has converted a frustrated browser into a confirmed booking — driving revenue for the developer and delivering a modern, trustworthy experience for the customer.

---

## Success Metrics

### User-Centric Metrics

- **Registration-to-Booking Conversion Rate** — Target: 15%+ within 30 days of registration; measured via event tracking (registration → booking creation)

- **Search-to-Detail Click-Through Rate** — Target: 30%+; measured by search result impression vs. property detail page views

- **Customer Satisfaction Score (CSAT)** — Target: 4.2+/5.0; collected via post-booking email survey

- **Favorites Usage Rate** — Target: 25%+ of registered users save at least one favorite; measured via Prisma query on Favorite model

### Business Metrics

- **Monthly Active Bookings** — Target: 50+ bookings/month by end of Phase 1; tracked via Booking model status counts

- **Property Catalog Growth** — Target: 100+ published properties within 3 months; measured via Property model with status=PUBLISHED

- **Admin Efficiency** — Target: <5 min average time from booking creation to admin confirmation; measured via timestamp delta

### Technical Metrics

- **API Response Time (p95)** — Target: <2 seconds; measured via Prometheus histogram

- **Core Web Vitals** — LCP <2.5s, FID <100ms, CLS <0.1; measured via Lighthouse CI and real-user monitoring

- **Uptime** — Target: 99.9% post-launch; measured via UptimeRobot

- **Error Rate** — Target: <0.5% of all API requests; measured via Sentry error count / total request count

### Tracking Plan

- `user.registered` — fires on successful registration (includes source, locale)

- `user.logged_in` — fires on successful login (includes method)

- `property.viewed` — fires on property detail page load (includes slug, propertyType, locale)

- `unit.viewed` — fires on unit detail page load (includes unitId, propertyId)

- `search.executed` — fires on search submission (includes all filter parameters, result count)

- `booking.started` — fires when user clicks "Book Now" (includes unitId)

- `booking.confirmed` — fires on successful booking creation (includes bookingReference)

- `booking.cancelled` — fires on booking cancellation (includes bookingReference, reason)

- `favorite.toggled` — fires on favorite add/remove (includes propertyId, action)

- `language.switched` — fires on locale change (includes from/to locale)

- `admin.property.created` — fires when admin creates a property

- `admin.booking.status_changed` — fires when admin updates booking status (includes old/new status)

---

## Technical Considerations

### Technical Needs

**Three-Tier Architecture:**

**Architecture Principles:**

- **Stateless API** — No server-side sessions; all state carried via JWT tokens

- **Separation of Concerns** — Three independent deployable units (frontend, admin, backend)

- **Horizontal Scalability** — PM2 cluster mode, load balancer ready

- **CDN Delivery** — All static assets and uploaded images served via CloudFront/Cloudflare

- **Caching Strategy** — Redis layer between API and database for hot data

- **No Docker** — Development environment runs PostgreSQL and Redis locally or via managed cloud services; Prisma handles all database management

**Full Technology Stack:**

| Layer           | Technology              | Version      | Role                                     |
| --------------- | ----------------------- | ------------ | ---------------------------------------- |
| Runtime         | Node.js                 | ^20.0.0      | Backend server runtime                   |
| Language        | TypeScript              | ^5.4.0       | All three apps                           |
| API Framework   | Express                 | ^4.19.0      | REST API                                 |
| ORM             | Prisma                  | ^5.10.0      | Database access layer                    |
| Database        | PostgreSQL              | 15.x         | Primary relational store                 |
| Cache           | Redis                   | 7.x          | Caching + refresh tokens + rate limiting |
| Object Storage  | AWS S3 / MinIO          | —            | Images, floor plans                      |
| CDN             | CloudFront / Cloudflare | —            | Static assets + media delivery           |
| Frontend        | Next.js                 | ^14.1.0      | Customer website (SSR/ISR/SSG)           |
| Admin UI        | React + Vite            | ^18 / ^5     | Admin dashboard                          |
| UI Library      | Material UI             | ^5.15.0      | Admin component library                  |
| CSS             | Tailwind CSS            | ^3.4.0       | Customer website styles                  |
| i18n            | next-intl               | ^3.9.0       | AR/EN bilingual + RTL                    |
| State           | Zustand                 | ^4.5.0       | Client state management                  |
| Server State    | TanStack Query          | ^5.28.0      | Caching + async server data              |
| Forms           | React Hook Form + Zod   | ^7 / ^3.22   | Form validation (shared schemas)         |
| Charts          | Recharts                | ^2.12.0      | Analytics dashboard                      |
| Data Grid       | MUI X DataGrid          | ^7.0.0       | Admin tables                             |
| Maps            | Leaflet + react-leaflet | ^1.9 / ^4.2  | Property map view                        |
| HTTP Client     | Axios                   | ^1.6.0       | API requests                             |
| Auth            | JWT (jsonwebtoken)      | ^9.0.0       | Access + refresh tokens                  |
| Hashing         | bcryptjs                | ^2.4.3       | Password storage                         |
| Image Pipeline  | Multer → Sharp          | ^1.4 / ^0.33 | Upload → resize → WebP                   |
| Email           | Nodemailer              | ^6.9.0       | Transactional emails                     |
| Process Manager | PM2                     | ^5.3.0       | Production process cluster               |
| Reverse Proxy   | Nginx                   | 1.25.x       | SSL, routing, gzip                       |
| Monitoring      | Prometheus + Grafana    | —            | Metrics and dashboards                   |
| Error Tracking  | Sentry                  | ^7.108.0     | Frontend + backend errors                |
| CI/CD           | GitHub Actions          | —            | Automated test + deploy pipeline         |
| Testing (unit)  | Jest + ts-jest          | ^29.7.0      | Service layer unit tests                 |
| Testing (e2e)   | Playwright              | ^1.42.0      | Critical user flow tests                 |
| Testing (load)  | k6                      | ^0.50.0      | 500 VU load simulation                   |
| Validation      | Zod                     | ^3.22.0      | Sole validation library (all apps)       |

**Prisma as Sole ORM:** Prisma ORM 5.x replaces all raw SQL migrations and query building. The full schema is defined declaratively in `prisma/schema.prisma`. Migrations are managed via `npx prisma migrate dev` (local) and `npx prisma migrate deploy` (staging/production). The Prisma Client is instantiated as a singleton:

```typescript
// src/config/prisma.ts
import { PrismaClient } from "@prisma/client";
declare global {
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
if (process.env.NODE_ENV !== "production") globalThis.__prisma = prisma;
export default prisma;
```

**Database Schema** includes **12 models**: `User`, `Developer`, `Location`, `Property`, `Unit`, `PropertyImage`, `UnitImage`, `Booking`, `Favorite`, `Notification`, `ContentPage`, `AuditLog` — plus **8 enums**: `UserRole`, `UserStatus`, `PropertyType`, `PropertyStatus`, `UnitType`, `UnitAvailability`, `BookingStatus`, `NotificationType`. All relations define proper `onDelete` behavior (`Cascade` for images/favorites, `Restrict` for bookings), and `@@index` decorators are applied on all foreign keys and frequently queried fields.

### Integration Points

- **AWS S3 / MinIO** — File storage for property images, floor plans, developer logos

- **CloudFront / Cloudflare** — CDN for static assets and uploaded images

- **SMTP Provider** — Nodemailer for transactional emails (booking confirmations, password resets, verification)

- **Google Maps / Leaflet** — Property location display on maps

- **Sentry** — Error tracking for both frontend applications and backend API

- **Prometheus + Grafana** — Server-side performance monitoring and alerting

- **GitHub Actions** — CI/CD pipeline for automated testing and deployment

### Data Storage & Privacy

- **PostgreSQL** stores all structured data, accessed exclusively via Prisma Client (never raw queries except for full-text search via `$queryRaw`)

- **Redis** caches hot data (featured properties, search results, session tokens, rate limit counters) with defined TTLs

- **S3** stores all binary files (images, floor plans) with CDN URLs stored in PostgreSQL via Prisma

- **Data Protection:** bcrypt hashing (salt 12) for passwords, encryption at rest for database, PII audit logging via AuditLog model, GDPR-aligned soft delete (UserStatus.DELETED)

- **SQL Injection Prevention:** Impossible via Prisma's parameterized queries — a key security advantage of the Prisma architecture

- **Compliance:** All secrets stored in environment variables (never committed to git), database in private subnet, SSH key-only access

### Scalability & Performance

**Optimization Strategies:**

- **Frontend:** Code splitting, lazy loading, WebP images with LQIP, tree-shaking

- **API:** Gzip/Brotli compression, pagination, field selection

- **Database:** Prisma-managed indexes on all key fields, pgBouncer connection pooling, query optimization via Prisma query logging in development

- **Caching:** Redis hot data with event-driven invalidation, HTTP cache headers, CDN static assets

- **Infrastructure:** Load balancer ready, PM2 cluster mode for horizontal scaling

### Potential Challenges

- **Full-text search limitations:** Prisma doesn't natively support PostgreSQL tsvector; mitigated by using `Prisma.$queryRaw` wrapper for search queries only

- **Concurrent booking conflicts:** Mitigated by Prisma `$transaction` with serializable isolation level

- **Arabic RTL complexity:** Requires thorough visual regression testing across all breakpoints; mitigated by using `next-intl` with dedicated RTL stylesheet

- **Image processing load:** Sharp operations (resize, compress, WebP conversion) can be CPU-intensive; mitigated by processing asynchronously and using CDN-cached results

- **Redis cache coherence:** Admin property updates must trigger cache invalidation; mitigated by event-driven invalidation patterns in service layer

---

## Milestones & Sequencing

### Project Estimate

**Large: 22 weeks total (3 phases)**

- Phase 1 MVP: 10 weeks

- Phase 2 Enhancements: 6 weeks

- Phase 3 Full Localization & Integrations: 6 weeks

### Team Size & Composition

**Small Team: 3 people**

- **1 Full-Stack Lead** — Backend API, Prisma schema, CI/CD, DevOps

- **1 Frontend Developer** — Customer website (Next.js) + Admin dashboard (React+Vite)

- **1 Product/Design** — UI/UX design, content, testing, QA

### Suggested Phases

**Phase 1: MVP (Weeks 1–10)**

- Key Deliverables:
  - Full-Stack Lead: Project scaffolding, Prisma schema finalization, `prisma migrate dev`, Auth API, Property/Unit CRUD APIs, Booking API, Notification system, image upload pipeline, CI/CD setup (Wk 1–6)

  - Frontend Dev: Admin dashboard core (properties, units, bookings management), Customer website (home, listings, detail, search, booking flow, user dashboard) (Wk 5–9)

  - Product/Design: Figma designs, content pages, integration testing, bug triage, staging deployment (Wk 1–10)

- Dependencies: PostgreSQL and Redis available locally or via managed cloud; AWS S3 bucket provisioned; SMTP credentials configured; Domain DNS configured for staging

**Phase 2: Enhancements (Weeks 11–16)**

- Key Deliverables:
  - Full-Stack Lead: Advanced search filters, property comparison API, favorites optimization, enhanced analytics endpoints

  - Frontend Dev: Property comparison UI, favorites dashboard, analytics charts (Recharts), advanced filter panel

  - Product/Design: User testing, performance optimization, SEO audit, content expansion

- Dependencies: Phase 1 deployed to staging with real data

**Phase 3: Full Localization & Integrations (Weeks 17–22)**

- Key Deliverables:
  - Full-Stack Lead: Full AR/EN bilingual API responses, external API integrations (CRM), WebSocket notifications (Phase 2 notification upgrade), performance hardening

  - Frontend Dev: Complete Arabic RTL polish, language-specific content, CRM dashboard widgets

  - Product/Design: Final QA across all browsers/devices, production deployment, launch readiness checklist

- Dependencies: Phase 2 complete; CRM integration specs finalized; Arabic content translations ready

---

## Backend Directory Structure

```
backend/
├── prisma/
│   ├── schema.prisma          # 12 models, 8 enums, all indexes
│   ├── migrations/            # Auto-generated migration files
│   └── seed.ts                # 1 SUPER_ADMIN, 3 locations, 3 devs, 5 props, 20 units
├── src/
│   ├── config/
│   │   ├── prisma.ts          # PrismaClient singleton
│   │   └── redis.ts           # ioredis client + graceful degradation
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── property.routes.ts
│   │   ├── booking.routes.ts
│   │   ├── favorite.routes.ts
│   │   ├── notification.routes.ts
│   │   ├── developer.routes.ts
│   │   ├── location.routes.ts
│   │   ├── contentPage.routes.ts
│   │   └── admin/
│   │       ├── user.admin.routes.ts
│   │       ├── property.admin.routes.ts
│   │       ├── booking.admin.routes.ts
│   │       ├── developer.admin.routes.ts
│   │       ├── contentPage.admin.routes.ts
│   │       ├── analytics.admin.routes.ts
│   │       └── auditLog.admin.routes.ts
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── property.controller.ts
│   │   ├── booking.controller.ts
│   │   ├── favorite.controller.ts
│   │   ├── notification.controller.ts
│   │   └── admin/
│   │       ├── user.admin.controller.ts
│   │       ├── property.admin.controller.ts
│   │       ├── booking.admin.controller.ts
│   │       └── analytics.admin.controller.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── property.service.ts
│   │   ├── booking.service.ts
│   │   ├── favorite.service.ts
│   │   ├── notification.service.ts
│   │   ├── developer.service.ts
│   │   ├── location.service.ts
│   │   ├── image.service.ts       # Multer → Sharp → S3
│   │   ├── cache.service.ts       # Redis wrapper
│   │   ├── email.service.ts       # Nodemailer + templates
│   │   └── analytics.service.ts
│   ├── middleware/
│   │   ├── authenticate.ts        # JWT verification
│   │   ├── authorize.ts           # RBAC role check
│   │   ├── validate.ts            # Zod schema validation
│   │   ├── errorHandler.ts        # Global error handler
│   │   └── rateLimiter.ts         # Redis-backed rate limit
│   ├── schemas/
│   │   ├── auth.schema.ts
│   │   ├── property.schema.ts
│   │   ├── booking.schema.ts
│   │   ├── developer.schema.ts
│   │   └── contentPage.schema.ts
│   ├── errors/
│   │   └── index.ts               # AppError, NotFoundError, ConflictError, etc.
│   ├── utils/
│   │   ├── api-response.ts        # apiResponse.success() / apiResponse.error()
│   │   ├── reference.ts           # generateBookingReference()
│   │   ├── pagination.ts          # buildPaginationMeta()
│   │   └── hash.ts                # SHA-256 for refresh token hashing
│   └── app.ts                     # Express app + global middleware
├── .env.example
├── package.json
└── tsconfig.json
```

## API Route Reference

### Public Routes

| Method | Path                             | Auth | Description                                 |
| ------ | -------------------------------- | ---- | ------------------------------------------- |
| `GET`  | `/api/v1/properties`             | None | List properties (filtered + paginated)      |
| `GET`  | `/api/v1/properties/featured`    | None | Featured properties (Redis-cached 5min)     |
| `GET`  | `/api/v1/properties/:slug`       | None | Property detail by slug (Redis-cached 2min) |
| `GET`  | `/api/v1/properties/:slug/units` | None | Units for a property                        |
| `GET`  | `/api/v1/search`                 | None | Full-text search (Redis-cached 3min)        |
| `GET`  | `/api/v1/developers`             | None | All developers (Redis-cached 60min)         |
| `GET`  | `/api/v1/developers/:id`         | None | Developer detail                            |
| `GET`  | `/api/v1/locations`              | None | All locations (Redis-cached 60min)          |
| `GET`  | `/api/v1/content-pages/:slug`    | None | Published content page                      |
| `GET`  | `/api/health`                    | None | Health check — DB + Redis status            |

### Auth Routes

| Method | Path                           | Auth   | Description                           |
| ------ | ------------------------------ | ------ | ------------------------------------- |
| `POST` | `/api/v1/auth/register`        | None   | Register new user                     |
| `POST` | `/api/v1/auth/login`           | None   | Login → access token + refresh cookie |
| `POST` | `/api/v1/auth/logout`          | Token  | Clear refresh token                   |
| `POST` | `/api/v1/auth/refresh-token`   | Cookie | Mint new access token                 |
| `POST` | `/api/v1/auth/forgot-password` | None   | Send password reset email             |
| `POST` | `/api/v1/auth/reset-password`  | None   | Use reset token                       |
| `GET`  | `/api/v1/auth/verify-email`    | None   | Verify email from link                |
| `GET`  | `/api/v1/auth/me`              | Token  | Get current user                      |
| `PUT`  | `/api/v1/auth/me`              | Token  | Update profile                        |
| `PUT`  | `/api/v1/auth/me/password`     | Token  | Change password                       |

### Authenticated Customer Routes

| Method | Path                                 | Roles    | Description            |
| ------ | ------------------------------------ | -------- | ---------------------- |
| `POST` | `/api/v1/bookings`                   | CUSTOMER | Create booking         |
| `GET`  | `/api/v1/bookings`                   | CUSTOMER | My bookings            |
| `GET`  | `/api/v1/bookings/:id`               | CUSTOMER | Booking detail (owns)  |
| `PUT`  | `/api/v1/bookings/:id/cancel`        | CUSTOMER | Cancel PENDING booking |
| `POST` | `/api/v1/favorites/:propertyId`      | CUSTOMER | Toggle favorite        |
| `GET`  | `/api/v1/favorites`                  | CUSTOMER | My favorites           |
| `GET`  | `/api/v1/notifications`              | CUSTOMER | My notifications       |
| `GET`  | `/api/v1/notifications/unread-count` | CUSTOMER | Unread badge count     |
| `PUT`  | `/api/v1/notifications/:id/read`     | CUSTOMER | Mark notification read |
| `PUT`  | `/api/v1/notifications/read-all`     | CUSTOMER | Mark all read          |

### Admin Routes (`/api/v1/admin/`)

| Method   | Path                                  | Roles       | Description                 |
| -------- | ------------------------------------- | ----------- | --------------------------- |
| `GET`    | `/admin/users`                        | ADMIN+      | List users                  |
| `GET`    | `/admin/users/:id`                    | ADMIN+      | User detail                 |
| `PUT`    | `/admin/users/:id/status`             | ADMIN+      | Suspend / activate / delete |
| `GET`    | `/admin/properties`                   | ADMIN+      | All properties (any status) |
| `POST`   | `/admin/properties`                   | ADMIN+      | Create property             |
| `PUT`    | `/admin/properties/:id`               | ADMIN+      | Update property             |
| `DELETE` | `/admin/properties/:id`               | ADMIN+      | Archive property            |
| `POST`   | `/admin/properties/:id/images`        | ADMIN+      | Upload images (multipart)   |
| `DELETE` | `/admin/properties/:id/images/:imgId` | ADMIN+      | Delete image                |
| `POST`   | `/admin/properties/:id/units`         | ADMIN+      | Add unit                    |
| `PUT`    | `/admin/units/:id`                    | ADMIN+      | Update unit                 |
| `DELETE` | `/admin/units/:id`                    | ADMIN+      | Delete unit                 |
| `GET`    | `/admin/bookings`                     | ADMIN+      | All bookings                |
| `GET`    | `/admin/bookings/:id`                 | ADMIN+      | Booking detail              |
| `PUT`    | `/admin/bookings/:id/status`          | ADMIN+      | Update booking status       |
| `GET`    | `/admin/developers`                   | ADMIN+      | All developers              |
| `POST`   | `/admin/developers`                   | ADMIN+      | Create developer            |
| `PUT`    | `/admin/developers/:id`               | ADMIN+      | Update developer            |
| `GET`    | `/admin/content-pages`                | ADMIN+      | All content pages           |
| `PUT`    | `/admin/content-pages/:slug`          | ADMIN+      | Update content page         |
| `GET`    | `/admin/analytics/overview`           | ADMIN+      | KPIs                        |
| `GET`    | `/admin/analytics/bookings`           | ADMIN+      | Booking trends chart data   |
| `GET`    | `/admin/analytics/users`              | ADMIN+      | User growth chart data      |
| `GET`    | `/admin/audit-logs`                   | SUPER_ADMIN | Audit log (superadmin only) |

## Security Requirements

| Requirement      | Implementation                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------- |
| Password hashing | bcrypt, salt rounds = 12                                                                                |
| Access token     | JWT HS256, 15-minute expiry, in-memory only                                                             |
| Refresh token    | 7-day expiry, stored as SHA-256 hash in Redis, delivered via httpOnly + Secure + SameSite=Strict cookie |
| SQL injection    | Zero risk — Prisma parameterized queries; `$queryRaw` uses `Prisma.sql` template literals               |
| XSS              | Helmet CSP headers; Next.js automatic output escaping                                                   |
| CSRF             | SameSite=Strict cookie + origin header check                                                            |
| CORS             | Whitelist-only (`CORS_ORIGINS` env var), credentials: true, no wildcard                                 |
| Rate limiting    | Global: 100 req/min; Auth routes: 5 req/min per IP (Redis-backed)                                       |
| Security headers | Helmet: HSTS, X-Frame-Options DENY, X-Content-Type nosniff, Referrer-Policy                             |
| Input validation | Zod `safeParse` on every request body and query params before business logic                            |
| File upload      | Multer: 10MB max, MIME type whitelist (image/jpeg, image/png, image/webp only)                          |
| Audit logging    | All admin mutations logged to `AuditLog` with IP, userId, entity, action                                |
| Secrets          | All in environment variables; `.env` in `.gitignore`; production via server env config                  |
