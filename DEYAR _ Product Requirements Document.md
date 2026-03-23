# DEYAR — Product Requirements Document

### TL;DR

DEYAR is a centralized real estate brokerage platform for the Egyptian market that aggregates verified property listings from developers and enables buyers to discover, compare, and reserve residential and commercial units entirely online. By replacing the fragmented broker-driven experience with structured listings, a seamless 4-step booking wizard, and a comprehensive admin dashboard, DEYAR targets property buyers, investors, and real estate seekers across Cairo, Alexandria, and Giza at launch.

---

## Goals

### Business Goals

1. **Launch with 100+ verified property listings** across at least 3 cities (Cairo, Alexandria, Giza) at MVP launch.

2. **Achieve 500+ booking requests** in the first 3 months post-launch, validating product-market fit.

3. **Generate brokerage commission revenue** by connecting qualified buyers with developers through confirmed reservations.

4. **Build brand recognition** as a trusted, transparent real estate marketplace in Egypt through SEO, bilingual content, and a premium user experience.

5. **Establish a scalable platform foundation** capable of supporting 500+ concurrent users without performance degradation, enabling rapid geographic expansion.

### User Goals

1. **Discover properties** that match budget, location, and type preferences in a single search — no need to visit multiple broker offices.

2. **Access complete, accurate property information** (images, floor plans, pricing, amenities, real-time availability) without contacting a broker.

3. **Reserve a unit online in 4 steps or fewer**, without needing to visit a physical office or negotiate with intermediaries.

4. **Track booking status and manage reservations** transparently through a personal dashboard with real-time notifications.

5. **Interact with DEYAR confidently**, knowing personal data and transaction details are secure and handled per privacy standards.

### Non-Goals

1. **Online payment processing or mortgage facilitation** — Phase 1 is reservation-only; all payments are handled offline between buyer and developer.

2. **Peer-to-peer property listings by individual sellers** — all listings are admin-managed and developer-sourced in Phase 1.

3. **Property management or rental workflows** — the platform supports for-sale/reservation flows only in Phase 1.

---

## User Stories

### Property Buyer / Customer

- As a property buyer, I want to **search properties by city, type, price, and bedrooms**, so that I can quickly find options that match my needs.

- As a property buyer, I want to **view a property's full details** (images, floor plans, amenities, pricing, unit availability), so that I can make an informed decision without a site visit.

- As a property buyer, I want to **reserve a unit in 4 steps online**, so that I can secure my interest without visiting an office.

- As a property buyer, I want to **track all my bookings and their statuses** in my personal dashboard, so that I always know where my reservation stands.

- As a property buyer, I want to **save properties to favorites**, so that I can revisit and compare them later.

### Registered User

- As a registered user, I want to **receive email and in-app notifications** when my booking is confirmed or updated, so that I don't have to manually check.

- As a registered user, I want to **cancel a pending booking** from my dashboard, so that I have control over my reservations.

- As a registered user, I want to **update my profile information and password**, so that my account details stay current.

### Admin

- As an admin, I want to **add, edit, and publish property listings** with images, units, and floor plans, so that customers always see up-to-date inventory.

- As an admin, I want to **review and update booking statuses** (confirm, cancel, complete), so that I can manage the reservation pipeline efficiently.

- As an admin, I want to **suspend or delete user accounts**, so that I can maintain platform integrity.

- As an admin, I want to **view analytics** (booking trends, popular properties, user growth), so that I can make data-driven decisions.

- As an admin, I want to **manage content pages** (About, FAQ, Terms, Privacy), so that the website stays current without engineering help.

### Super Admin

- As a super admin, I want to **manage admin accounts and system configuration**, so that I can control platform access and settings at the highest level.

---

## Functional Requirements

- **Authentication & Accounts** (Priority: P0 — Must Have for MVP)
  - **User Registration:** Email + password signup with email verification flow (verification link expires in 24 hours).

  - **Secure Login:** JWT-based authentication with access token (15-minute expiry) and refresh token (7-day expiry) stored in httpOnly cookies.

  - **Password Reset:** Forgot password → email reset link (1-hour expiry) → new password form with strength validation.

  - **Profile Management:** Edit name, email, phone.

  - **Role-Based Access Control:** Three roles — CUSTOMER, ADMIN, SUPER_ADMIN — with distinct permissions enforced at the API middleware layer.

- **Property Discovery** (Priority: P0)
  - **Search & Filter:** Full-text search by title/description/location using PostgreSQL tsvector+tsquery via Prisma.$queryRaw, with filters for property type, unit type, city, district, price range, bedrooms, bathrooms, area, developer, and availability status.

  - **Property Listings Page:** Grid, List, and Map view options with sort by newest, price ascending/descending, most popular, and largest area. URL parameters sync with all active filters for shareable/bookmarkable URLs.

  - **Property Detail Page:** Image gallery with lightbox (16:9 main image, thumbnail strip), amenities grid, available units list with status badges (Available/Reserved/Sold), floor plan viewer, embedded map, and sticky booking sidebar on desktop.

  - **Developer Directory:** Listing page and individual profile pages for developers, showing associated properties and developer details (logo, description, contact info).

- **Booking System** (Priority: P0)
  - **4-Step Booking Wizard:** Step 1 — unit selection (radio list); Step 2 — personal details pre-filled from profile with inline validation (+966 phone default); Step 3 — full review with edit links and terms agreement checkbox; Step 4 — animated confirmation with booking reference (format: DYR-YYYYMMDD-XXXX).

  - **Booking Management:** Users view all bookings with status tabs (All / Pending / Confirmed / Cancelled / Completed) and can cancel pending bookings via confirmation dialog.

  - **Booking Reference Generation:** Unique human-readable reference per booking, generated server-side with date prefix and alphanumeric suffix.

- **User Dashboard** (Priority: P0)
  - **Bookings Tab:** All bookings displayed as cards with reference, property name, unit, date, and status badge. Detail view and cancel actions available.

  - **Favorites Tab:** Saved properties displayed in a grid with sort and remove options.

  - **Profile Tab:** Editable name, email, phone fields; password change form; account deletion with confirmation.

  - **Notifications Tab:** Chronological notification list with unread highlighting, individual mark-as-read, and mark-all-read action.

- **Admin Dashboard** (Priority: P0)
  - **Overview:** KPI cards (Total Users, Active Listings, Pending Bookings, Total Bookings) with growth indicators. Charts: booking trends line chart, popular properties bar chart, user growth line chart, revenue by city donut chart.

  - **User Management:** Searchable/filterable user list with view, suspend, activate, and soft-delete actions.

  - **Property Management:** Full CRUD for properties and units. Image upload with drag-and-drop reordering. Tabbed form (General Info / Media / Units / Amenities / Settings). Auto-save draft every 30 seconds. Separate Save Draft and Publish actions. Slug auto-generated from title. Preview opens live page in new tab.

  - **Booking Management:** Filter bookings by status, view full booking details, update status with admin notes, trigger customer notifications on status change.

  - **Developer Management:** CRUD for developer profiles (name, logo, description, contact info).

  - **Content Page Management:** Edit About, FAQ, Terms & Conditions, and Privacy Policy pages via a rich text editor (no engineering required).

  - **Analytics:** Booking trends (30/60/90 day windows), popular properties bar chart, user growth line chart, revenue by city donut chart — all powered by Recharts.

- **Notifications** (Priority: P1)
  - **In-App:** Unread badge count in header, dropdown notification panel, full notifications page, mark-as-read per item and mark-all-read.

  - **Email:** Bilingual AR/EN templates for: Booking Created, Booking Confirmed, Booking Cancelled, Password Reset, Email Verification, Account Suspended. Sent via Nodemailer with MJML or React Email templates.

- **Content Pages** (Priority: P1)
  - **Static Pages:** About Us, Contact Us (with form + embedded map), FAQ (accordion grouped by category), Terms & Conditions, Privacy Policy — all admin-editable.

---

## User Experience

**Entry Point & First-Time User Experience**

- Users arrive at the DEYAR homepage via search engines (SEO-optimized with Next.js ISR/SSG), social media campaigns, or direct URL entry.

- The homepage hero section features a full-screen background image with a DEYAR Blue (#1A3C6E) overlay, a compelling Arabic/English headline, subheadline, and an inline search bar with City, Type, and Budget dropdowns.

- Three animated counters — "500+ Properties," "50+ Developers," "10+ Cities" — build immediate trust and credibility.

- A Featured Properties horizontal scroll carousel (6–8 cards) and a Popular Locations section guide initial exploration.

- Users can browse all properties, view details, and save favorites **without registering**. Registration is prompted only when initiating a booking.

**Core Experience**

- **Step 1: Search & Filter Properties**
  - User enters a search query or interacts with filter controls: City, Property Type, Price Range, Bedrooms, Developer.

  - Results update in real-time with URL parameter synchronization. Active filters are displayed as dismissible chips above results.

  - View toggle allows switching between Grid (default), List, and Map views.

  - Sort options: Newest, Price (low to high), Price (high to low), Most Popular, Largest Area.

  - On mobile: filters open as a full-screen bottom sheet panel with Apply and Reset buttons.

  - The URL is shareable and bookmarkable — all filter and sort states are preserved in query parameters.

- **Step 2: View Property Details**
  - User clicks a property card to navigate to the Property Detail Page.

  - Top section: image gallery with 16:9 main image, horizontal thumbnail strip, and lightbox on click for full-screen viewing.

  - Below gallery: property title, developer name (linked to developer profile), location with embedded map, property type, and full description.

  - Desktop: a sticky sidebar shows starting price, number of available units, a prominent "Book a Unit" CTA button, and a payment plan note.

  - Amenities are displayed in an icon grid. Floor plans are viewable in a dedicated section.

  - Available Units section lists all units with type, bedrooms, area (sqm), floor, price, and an availability badge (Available / Reserved / Sold). Each available unit has a "Book This Unit" button.

  - Heart icon allows saving to favorites with optimistic UI toggle and toast confirmation. Works without page reload.

- **Step 3: Book a Unit (4-Step Wizard)**
  - A horizontal progress indicator at the top of the wizard is always visible, showing the current step.

  - **Wizard Step 1 — Unit Selection:** If not pre-selected from the detail page, user selects a unit via a radio list showing unit details and price. Validation ensures a unit is selected before proceeding.

  - **Wizard Step 2 — Personal Details:** Form pre-fills name, email, and phone from the user's profile. Phone field defaults to +20 country code (Egypt). Inline real-time validation (Zod) highlights errors immediately. All fields are required.

  - **Wizard Step 3 — Review & Confirm:** Full summary of selected unit, property, and personal details with "Edit" links to return to previous steps. A Terms & Conditions checkbox must be checked to proceed. Terms link opens in a new tab.

  - **Wizard Step 4 — Confirmation:** Animated success checkmark, booking reference displayed prominently (format: DYR-20260319-K7M2), email confirmation note, and two CTAs: "View My Bookings" and "Browse More Properties."

  - If the user is not logged in when initiating a booking, they are redirected to the login page with a return URL. After authentication, they are returned to the exact booking step.

  - On booking conflict (unit already reserved): a toast notification displays "This unit is no longer available" and the user is redirected to the property page to select a different unit.

- **Step 4: Manage Bookings via Dashboard**
  - User accesses "My Bookings" from the dashboard sidebar (desktop) or bottom tab bar (mobile).

  - Booking cards display reference number, property name, unit identifier, booking date, and status badge (color-coded: Pending = amber, Confirmed = green, Cancelled = red, Completed = blue).

  - Status tabs allow quick filtering: All / Pending / Confirmed / Cancelled / Completed.

  - "Cancel Booking" action is available for pending bookings only, triggering a confirmation dialog before execution.

  - Email and in-app notifications are sent on every status change.

**Advanced Features & Edge Cases**

- **Map View:** Interactive Leaflet/Google Maps on the listings page with clustered markers, price badge per marker, popup mini-card on click (image, title, price, "View" link), and "Search this area" button after pan/zoom.

- **Admin Property Form:** Tabbed interface (General / Media / Units / Amenities / Settings), auto-save draft every 30 seconds, slug auto-generated from title (editable), "Preview" opens the live customer-facing page in a new tab, separate "Save Draft" and "Publish" actions.

- **Concurrent Booking Conflict:** If two users attempt to book the same unit simultaneously, the server uses a Prisma transaction with an atomic availability check. The second request receives a 409 Conflict response with a user-friendly message.

- **Session Expiry:** A modal overlay displays "Your session has expired. Please log in again." with a redirect to the login page preserving the return URL.

- **Offline State:** A global banner appears: "You're offline. Some features may be unavailable."

- **404 Page:** Custom page with an illustration, "Property not found" message, and a search CTA to redirect users.

**UI/UX Highlights**

- **Brand Colors:** DEYAR Blue #1A3C6E (headers, CTAs, navigation), DEYAR Gold #C8963E (accents, featured badges, premium CTAs), White #FFFFFF (backgrounds).

- **Typography:** Inter for English content, Noto Kufi Arabic for Arabic content, 4px base spacing system.

- **Bilingual Support:** Full Arabic RTL (default) and English LTR. Language toggle in the header (desktop) and navigation drawer (mobile). URL prefixes: `/ar/` and `/en/`.

- **Accessibility (WCAG 2.1 AA):** 4.5:1 color contrast ratio for normal text, visible focus indicators (2px ring), 44×44px minimum touch targets, alt text on all images, aria-labels on icon-only buttons, skip-to-main-content link.

- **Loading States:** Skeleton loaders on all dynamic content, LQIP (Low-Quality Image Placeholder) for property images, optimistic UI updates for favorites and notification actions.

- **Property Card Interactions:** 16:10 image ratio, shadow-md at rest / shadow-lg on hover, card lifts 2px and image zooms to 1.05× on hover with a 200ms ease-out transition. All animations respect `prefers-reduced-motion`.

- **Responsive Breakpoints:** Mobile 0–639px (1 card/row, hamburger nav, bottom tab dashboard), Tablet 640–1023px (2 cards/row), Desktop 1024px+ (3–4 cards/row, full nav, sticky sidebar).

- **Admin Dashboard:** 260px collapsible sidebar (collapses to 64px icon-only mode), Material UI 5 with DEYAR primary color override, data tables with search, filter, sort, pagination, bulk actions, and skeleton row loading states.

---

## Narrative

Ahmed is a 34-year-old software engineer in Cairo looking to buy his first apartment. For weeks, he has spent his weekends driving between developer showrooms, calling brokers who quote inconsistent prices, and comparing grainy WhatsApp photos. The process is opaque, exhausting, and deeply frustrating.

One evening, Ahmed opens DEYAR on his phone. The homepage greets him in Arabic with a clean, inviting search bar. He types "New Cairo," sets his budget to 3,500,000 EGP, and selects 3 bedrooms. In two taps, 47 results appear. He switches to map view and spots a cluster of listings near his preferred neighborhood. He taps a card — **Al Nakheel Residences** — and is greeted by a full image gallery, a clear floor plan, a detailed amenities list, and real-time unit availability. No guesswork. He saves it to his favorites with a single tap.

The next morning at work, Ahmed opens his laptop and revisits Al Nakheel Residences from his favorites. He clicks "Book This Unit" on Unit A-301. His name and phone number are already filled in from his profile. He reviews the details, checks the terms, and clicks "Confirm." A booking reference appears instantly: **DYR-20260319-K7M2**. A confirmation email lands in his inbox within seconds.

Two days later, a notification pops up: "Your booking has been confirmed." No broker. No showroom. No wasted weekends.

For the DEYAR team, Ahmed's journey translates directly into a confirmed booking, a brokerage commission, and a satisfied customer who is already sharing the platform link with colleagues.

---

## Success Metrics

### User-Centric Metrics

- **Search-to-booking conversion rate:** Target 3%+ of search sessions resulting in a booking request within the first 6 months. Measured via analytics funnel from `search_performed` to `booking_submitted`.

- **Booking flow completion rate:** 70%+ of users who start Step 1 complete Step 4 (Confirmation) without dropping off. Measured via `booking_step_completed` events.

- **User satisfaction (NPS):** Target NPS of 40+ from post-booking survey sent via email within 48 hours of booking confirmation.

- **Monthly active users (MAU):** 2,000+ MAU by end of Month 3 post-launch. Measured via authenticated and unauthenticated `page_view` events.

- **Favorites engagement:** Target 1+ favorite saved per 5 search sessions as a proxy for content quality and engagement.

### Business Metrics

- **Total booking requests:** 500+ in the first 3 months post-launch.

- **Active property listings at launch:** 100+ verified and published listings across 3+ cities.

- **Developer onboarding:** 10+ developers with active listings by launch date.

- **Platform uptime:** 99.9% monthly uptime SLA maintained post-launch, monitored via UptimeRobot.

### Technical Metrics

- **Page load time:** <3 seconds on a simulated 3G connection (Lighthouse audit).

- **Largest Contentful Paint (LCP):** <2.5 seconds on desktop and mobile.

- **API response time (p95):** <2 seconds under normal load conditions.

- **Concurrent user capacity:** 500+ simultaneous users without performance degradation, validated via k6 load testing.

### Tracking Plan

- `page_view` — page name, locale (ar/en), user_id (if authenticated)

- `search_performed` — query text, filters applied (JSON), results count

- `property_card_clicked` — property_id, source (featured / search / location)

- `property_detail_viewed` — property_id, time on page (seconds)

- `unit_selected` — unit_id, property_id

- `booking_step_completed` — step number (1/2/3/4), booking_id

- `booking_submitted` — booking_id, property_id, unit_id

- `booking_cancelled` — booking_id, cancellation reason

- `favorite_added` — property_id

- `favorite_removed` — property_id

- `notification_clicked` — notification_id, notification type

- `auth_registered` — method (email)

- `auth_logged_in` — method (email)

- `admin_property_published` — property_id

- `admin_booking_status_updated` — booking_id, new_status

---

## Technical Considerations

### Technical Needs

DEYAR follows a **three-tier architecture** (Client → API → Data):

**Prisma ORM** manages all database interactions — schema definition, type-safe queries, migrations (`npx prisma migrate dev` for development, `npx prisma migrate deploy` for production), and database seeding (`npx prisma db seed`). No raw SQL queries are used except `Prisma.$queryRaw` for PostgreSQL full-text search (tsvector + tsquery). The Prisma schema enforces data model integrity at the ORM layer, with `@@index` decorators managing query performance on frequently filtered columns (city, property type, status, price).

### Integration Points

- **AWS S3** (or MinIO for local development) for property images and floor plans — uploaded via Multer and processed through a Sharp pipeline (resize, compress, generate thumbnails).

- **CloudFront / Cloudflare CDN** for static asset delivery and processed image caching.

- **SMTP Provider** (Nodemailer) for transactional emails — bilingual AR/EN templates built with MJML or React Email.

- **Redis 7.x+** for caching (featured properties: 5-min TTL, search results: 3-min TTL), refresh token storage, and API rate limiting.

- **Leaflet or Google Maps SDK** for interactive property map views on the listings and detail pages.

- **Swagger** (swagger-jsdoc + swagger-ui-express) for auto-generated API documentation accessible at `/api/docs`.

- **Sentry** for frontend and backend error tracking and performance monitoring.

### Data Storage & Privacy

- **PostgreSQL 15.x+** serves as the primary database, accessed exclusively via Prisma Client. No direct SQL connections from application code.

- **Prisma schema** defines all models (User, Property, Unit, Booking, Developer, Location, Notification, Favorite, ContentPage, AuditLog) with relationships, enums, and indexes.

- **Passwords** are hashed with bcrypt (salt rounds: 12) before storage.

- **PII actions** (profile updates, account deletions, admin overrides) are logged in an AuditLog model via Prisma for compliance traceability.

- **Soft delete** for user accounts (status field: ACTIVE / SUSPENDED / DELETED) — GDPR-aligned; no hard deletes without SUPER_ADMIN action.

- All secrets (DATABASE_URL, JWT_SECRET, S3 credentials, SMTP passwords) stored in environment variables, never committed to version control. DATABASE_URL format: `postgresql://user:pass@host:5432/deyar?schema=public`.

- Database connections over SSL in production. Database server is not publicly accessible (private subnet).

### Scalability & Performance

- **Target capacity:** 500+ concurrent users, <3-second page load, <2-second API p95 response time.

- **pgBouncer** connection pooling for PostgreSQL at scale, preventing connection exhaustion under high concurrency.

- **Redis caching layer** reduces database hits on high-traffic paths (featured properties, search results, developer directory).

- **Next.js ISR (Incremental Static Regeneration) and SSG** reduce server load on high-traffic public pages (homepage, property listings, developer pages).

- **Nginx** reverse proxy with gzip/brotli compression. **PM2** clustering for the Node.js backend across available CPU cores.

### Potential Challenges

- **Concurrent booking conflicts:** Two users attempting to book the same unit simultaneously. Mitigated via **Prisma interactive transactions** (`prisma.$transaction`) that perform an atomic availability check and status update within a single database transaction. The second request receives a 409 Conflict response.

- **Media processing latency:** Large image uploads processed synchronously via Sharp can slow API response times. For Phase 1, processing is synchronous with a 10MB upload limit. Phase 2 should introduce an async job queue (Bull/BullMQ with Redis) for background processing.

- **Full-text search at scale:** PostgreSQL tsvector performs well up to \~500K records. If the platform scales significantly, Phase 3 should evaluate Elasticsearch or Typesense for dedicated search infrastructure.

- **RTL/LTR layout correctness:** Bilingual Arabic RTL and English LTR support across every page requires disciplined use of Tailwind CSS logical properties (`ms-`, `me-`, `ps-`, `pe-`) and thorough testing of next-intl locale switching.

- **Rate limiting and abuse prevention:** API rate limiting via Redis-backed middleware (express-rate-limit + rate-limit-redis) to prevent booking spam and brute-force authentication attempts.

---

## Milestones & Sequencing

### Project Estimate

**Large — 10 weeks for Phase 1 MVP**

### Team Size & Composition

**Medium team of 4–5 people**, moving fast with clear ownership boundaries:

### Suggested Phases

**Phase 1 — Foundation & Core API (Weeks 1–2)**

- Key Deliverables:
  - Monorepo setup (Turborepo or Nx) with shared TypeScript configs and ESLint rules.

  - Prisma schema finalization for all core models (User, Property, Unit, Booking, Developer, Location, Favorite, Notification, AuditLog, ContentPage) and first migration via `npx prisma migrate dev`.

  - PostgreSQL + Redis local development environment configured.

  - Authentication API: register, login, refresh token, logout, email verification, password reset — all via Prisma Client.

  - Environment variables documented and configured (.env.example).

  - GitHub Actions CI skeleton (lint, type-check, test on PR).

- Dependencies: DATABASE_URL and all env vars configured; design system tokens finalized by designer.

**Phase 2 — Property & Booking APIs (Weeks 3–4)**

- Key Deliverables:
  - Property, Unit, Developer, and Location CRUD APIs — all queries via Prisma Client with proper includes and selects.

  - Image upload pipeline: Multer for multipart handling → Sharp for resize/compress → S3 upload → CDN URL stored in database via Prisma.

  - Booking API with Prisma interactive transaction for conflict-safe unit reservation (atomic availability check + status update).

  - Favorites API (toggle) and Notifications API (create, list, mark-read).

  - Full-text search endpoint using `Prisma.$queryRaw` with PostgreSQL tsvector + tsquery.

  - Swagger API documentation for all endpoints.

- Dependencies: S3 bucket (or MinIO) provisioned; SMTP credentials available for email notifications.

**Phase 3 — Admin Dashboard (Weeks 5–6)**

- Key Deliverables:
  - Admin authentication flow and RBAC middleware (ADMIN / SUPER_ADMIN).

  - Property management UI: tabbed form (General / Media / Units / Amenities / Settings), drag-and-drop image reordering, auto-save draft, Publish/Draft workflow.

  - Booking management: filterable list, detail view, status update with admin notes, customer notification trigger.

  - User management: search, filter, view profile, suspend, activate, soft-delete.

  - Analytics dashboard: KPI cards, booking trends chart, popular properties chart, user growth chart, revenue by city chart (Recharts).

  - Content page CMS: rich text editor for About, FAQ, Terms, Privacy.

- Dependencies: All backend APIs from Phases 1–2 stable and documented.

**Phase 4 — Customer Website (Weeks 7–9)**

- Key Deliverables:
  - Homepage: hero section with inline search, animated counters, featured properties carousel, popular locations grid, how-it-works section.

  - Property Listings page: grid/list/map views, full filter suite, sort options, URL parameter sync, pagination.

  - Property Detail page: image gallery with lightbox, amenities grid, units table, floor plan viewer, embedded map, sticky booking sidebar.

  - 4-Step Booking Flow: complete wizard with progress indicator, pre-filled forms, validation, conflict handling, and confirmation screen.

  - User Dashboard: bookings tab (with status tabs), favorites tab, profile tab (edit/password/delete), notifications tab.

  - Auth pages: login, register, forgot password, reset password, email verification.

  - Content pages: About Us, Contact Us (form + map), FAQ (accordion), Terms & Conditions, Privacy Policy.

  - Full bilingual support: AR (RTL) and EN (LTR) via next-intl with `/ar/` and `/en/` URL prefixes.

- Dependencies: All APIs stable; Figma designs handed off for all pages; AR/EN translation strings prepared.

**Phase 5 — QA, Integration Testing & Launch (Week 10)**

- Key Deliverables:
  - Integration tests: Jest + Supertest against a test database using `npx prisma migrate reset` for clean state between test suites.

  - E2E tests: Playwright for critical flows (booking wizard, admin property publish, user registration).

  - Load testing: k6 simulation with 500 concurrent users against staging environment.

  - Lighthouse audit: LCP <2.5s, Performance score >90 on mobile and desktop.

  - Cross-browser testing: Chrome, Firefox, Safari, Edge (desktop + mobile).

  - Staging deployment to staging.deyar.com with full production-like configuration.

  - Production deployment with `npx prisma migrate deploy` for safe, versioned schema migration.

  - Post-launch monitoring: Sentry (errors), PM2 (process management), UptimeRobot (uptime SLA), Redis monitoring.

- Dependencies: All phases complete; staging server provisioned; DNS configured for deyar.com and staging.deyar.com.

---

## Booking Status Flow

```
                           ┌─────────────────────────────────────────────────────────┐
                           │                    BOOKING LIFECYCLE                    │
                           └─────────────────────────────────────────────────────────┘

  Customer submits booking
           │
           ▼
      ┌─────────┐
      │ PENDING │ ◄─── Created via POST /api/v1/bookings
      └────┬────┘       Unit availability checked atomically (Prisma $transaction)
           │             Unit.availability → RESERVED
           │
     ┌─────┴─────┐
     │           │
     ▼           ▼
┌──────────┐  ┌────────────┐
│CONFIRMED │  │ CANCELLED  │ ◄─── Customer cancels via dashboard (PENDING only)
└────┬─────┘  └────────────┘       OR Admin cancels
     │              │               Unit.availability → AVAILABLE on cancel
     │              │
     ▼              ▼
┌──────────┐  ┌────────────┐
│COMPLETED │  │            │
└──────────┘  │            │
   (Admin     └────────────┘
    marks
  after deal
   finalised)

Transitions:     PENDING → CONFIRMED (Admin action)
                 PENDING → CANCELLED (Customer or Admin)
                 CONFIRMED → COMPLETED (Admin action, after offline payment)
                 CONFIRMED → CANCELLED (Admin only)

Side Effects on Every Transition:
  • prisma.notification.create (in-app)
  • emailService.send (bilingual template)
  • auditLogService.log (all admin-driven transitions)
  • Unit.availability set to AVAILABLE when booking reaches CANCELLED
```

---

## Page Rendering Strategy

| Page                          | Route                     | Strategy | Revalidation | Rationale                                                   |
| ----------------------------- | ------------------------- | -------- | ------------ | ----------------------------------------------------------- |
| Homepage                      | `/`                       | ISR      | 60s          | High traffic, semi-static featured properties               |
| Properties Listing            | `/properties`             | SSR      | —            | Filter params in URL must be server-rendered for SEO        |
| Property Detail               | `/properties/[slug]`      | ISR      | 30s          | Detail pages are SEO-critical; content changes infrequently |
| Developer Profile             | `/developers/[id]`        | ISR      | 120s         | Rarely updated; SEO value                                   |
| Developer Directory           | `/developers`             | ISR      | 120s         |                                                             |
| Booking Wizard                | `/properties/[slug]/book` | CSR      | —            | Auth-gated, dynamic state machine — no SSR benefit          |
| User Dashboard (all tabs)     | `/dashboard/*`            | CSR      | —            | Auth-protected; user-specific, no SEO value                 |
| Login / Register              | `/login`, `/register`     | CSR      | —            | Auth pages, no indexing needed                              |
| Forgot/Reset Password         | `/forgot-password`, etc.  | CSR      | —            |                                                             |
| Search Results                | `/search`                 | SSR      | —            | Query in URL must be server-rendered                        |
| About / FAQ / Terms / Privacy | `/about`, etc.            | ISR      | 300s         | Admin-editable content; rarely changes                      |
| Contact Us                    | `/contact`                | ISR      | 3600s        | Static form page                                            |
| 404 / Error                   | `not-found.tsx`           | Static   | —            | Fully static, no data needed                                |

---

## API Endpoint Quick Reference

> For full request/response contracts see the TSD. For route implementation details see the TRD.

### Public Endpoints (No Auth)

| Method | Path                       | Description                                |
| ------ | -------------------------- | ------------------------------------------ |
| GET    | `/api/v1/properties`       | List/filter/search properties (pagination) |
| GET    | `/api/v1/properties/:slug` | Property detail with units                 |
| GET    | `/api/v1/search?q=...`     | Full-text search                           |
| GET    | `/api/v1/developers`       | Developer directory                        |
| GET    | `/api/v1/developers/:id`   | Developer profile + properties             |
| GET    | `/api/v1/locations`        | Available locations list                   |
| GET    | `/api/v1/pages/:slug`      | Content page by slug                       |

### Auth Endpoints

| Method | Path                           | Description                              |
| ------ | ------------------------------ | ---------------------------------------- |
| POST   | `/api/v1/auth/register`        | Create account + send verification email |
| POST   | `/api/v1/auth/login`           | Login → access token + refresh cookie    |
| POST   | `/api/v1/auth/refresh`         | Rotate refresh token                     |
| POST   | `/api/v1/auth/logout`          | Clear refresh cookie + Redis entry       |
| POST   | `/api/v1/auth/verify-email`    | Verify email from token in link          |
| POST   | `/api/v1/auth/forgot-password` | Send reset link                          |
| POST   | `/api/v1/auth/reset-password`  | Set new password from token              |

### Customer Endpoints (Requires Auth)

| Method | Path                             | Description                                   |
| ------ | -------------------------------- | --------------------------------------------- |
| GET    | `/api/v1/me`                     | Current user profile                          |
| PUT    | `/api/v1/me`                     | Update profile (name, phone)                  |
| PUT    | `/api/v1/me/password`            | Change password                               |
| DELETE | `/api/v1/me`                     | Request account deletion (soft)               |
| GET    | `/api/v1/bookings`               | My bookings (paginated, filterable by status) |
| POST   | `/api/v1/bookings`               | Create booking                                |
| GET    | `/api/v1/bookings/:id`           | Booking detail                                |
| DELETE | `/api/v1/bookings/:id`           | Cancel booking (PENDING only)                 |
| GET    | `/api/v1/favorites`              | My saved properties                           |
| POST   | `/api/v1/favorites`              | Add to favorites                              |
| DELETE | `/api/v1/favorites/:propertyId`  | Remove favorite                               |
| GET    | `/api/v1/notifications`          | Notification list (unread first)              |
| PUT    | `/api/v1/notifications/:id/read` | Mark notification as read                     |
| PUT    | `/api/v1/notifications/read-all` | Mark all as read                              |

### Admin Endpoints (Requires ADMIN or SUPER_ADMIN)

| Method         | Path                                  | Description                          |
| -------------- | ------------------------------------- | ------------------------------------ |
| GET            | `/api/v1/admin/users`                 | User list (search, filter, paginate) |
| PATCH          | `/api/v1/admin/users/:id/status`      | Suspend / activate / delete user     |
| GET/POST       | `/api/v1/admin/properties`            | List all / create property           |
| GET/PUT/DELETE | `/api/v1/admin/properties/:id`        | Property CRUD                        |
| POST/DELETE    | `/api/v1/admin/properties/:id/images` | Upload / delete property image       |
| GET/POST       | `/api/v1/admin/properties/:id/units`  | List / add unit                      |
| PUT/DELETE     | `/api/v1/admin/units/:id`             | Update / delete unit                 |
| GET            | `/api/v1/admin/bookings`              | All bookings (filter by status)      |
| PUT            | `/api/v1/admin/bookings/:id/status`   | Update booking status + admin notes  |
| GET/POST       | `/api/v1/admin/developers`            | Developer list / create              |
| PUT/DELETE     | `/api/v1/admin/developers/:id`        | Update / delete developer            |
| GET/POST       | `/api/v1/admin/pages`                 | Content pages list / create          |
| PUT            | `/api/v1/admin/pages/:id`             | Update content page                  |
| GET            | `/api/v1/admin/analytics/summary`     | KPI totals                           |
| GET            | `/api/v1/admin/analytics/bookings`    | Booking trend data                   |
| GET            | `/api/v1/admin/analytics/properties`  | Popular properties data              |
| GET            | `/api/v1/admin/analytics/users`       | User growth data                     |
