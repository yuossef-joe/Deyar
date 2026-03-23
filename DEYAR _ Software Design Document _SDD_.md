# DEYAR — Software Design Document (SDD)

### TL;DR

This Software Design Document translates the DEYAR PRD v1.0 and TRD (Prisma Edition) v1.0 into concrete, implementable software design decisions. It covers the complete system decomposition — a three-tier, Docker-free architecture comprising a Next.js 14 customer website, a React+Vite+MUI admin dashboard, and a Node.js+Express+Prisma backend API backed by PostgreSQL 15 and Redis 7 — providing the engineering team with component architecture, data flow diagrams, module-level design, interaction patterns, and deployment topology needed to build the DEYAR Egyptian real estate platform.

---

## Goals

### Business Goals

1. **Deliver a production-ready architecture** that supports 500+ concurrent users with p95 response times under 500ms for property search and under 2 seconds for all page loads.

2. **Eliminate double-booking risk** through Prisma interactive transactions that atomically check unit availability and create reservations, achieving zero booking conflicts.

3. **Reduce time-to-market to 10 weeks** by using a monorepo structure with three independently deployable units (frontend, admin, backend) enabling parallel development.

4. **Achieve 80%+ unit test coverage** on the service layer and full E2E coverage of the booking critical path to ensure production stability.

5. **Enable sub-30-minute deployments** via GitHub Actions CI/CD with automated Prisma migrations, PM2 process management, and zero-downtime reloads.

### User Goals

1. **Frontend developers** receive a fully annotated component hierarchy, state management patterns (Zustand + TanStack Query), and API client design so they can implement pages without ambiguity.

2. **Backend engineers** receive complete service layer architecture, middleware chain documentation, Prisma schema with all indexes, and API route definitions to build endpoints consistently.

3. **QA engineers** receive data flow diagrams, error handling specifications, and testing strategy (unit/integration/E2E/load) to build comprehensive test suites.

4. **All engineers** understand the caching strategy (Redis key inventory with TTLs), authentication flow (JWT + httpOnly refresh cookies), and security posture to implement features correctly from the start.

### Non-Goals

1. **Mobile native application design** — this SDD covers web applications only; a React Native mobile app is deferred to Phase 2+.

2. **Payment gateway integration** — no online payment processing is designed in this version; bookings are interest reservations only.

3. **Multi-tenancy architecture** — the platform serves a single DEYAR brand; white-label or multi-agency support is out of scope.

---

## User Stories

**Frontend Developer**

- As a frontend developer, I want a complete component tree with prop interfaces and state management patterns, so that I can implement UI features without guessing data shapes.

- As a frontend developer, I want documented API client interceptors (auth token injection, 401 silent refresh, error normalization), so that I can make API calls with consistent error handling.

- As a frontend developer, I want i18n architecture documented (next-intl, RTL dir attribute, font loading), so that I can build bilingual AR/EN pages correctly from day one.

**Backend Engineer**

- As a backend engineer, I want the controller-service-Prisma pattern documented with exact middleware chains per route, so that I can implement new endpoints following the established pattern.

- As a backend engineer, I want the complete Prisma schema with all models, enums, relations, and indexes, so that I can run `prisma migrate dev` and have the database ready immediately.

- As a backend engineer, I want data flow diagrams for critical paths (search, booking, admin status update), so that I understand the full request lifecycle including caching and notifications.

- As a backend engineer, I want the Redis caching strategy (key naming, TTLs, invalidation triggers) documented, so that I implement cache read/write correctly in every service.

**QA Engineer**

- As a QA engineer, I want the error handling specification (custom error classes, HTTP status mapping, response format), so that I can write assertion-complete integration tests.

- As a QA engineer, I want E2E test scenarios documented (booking conflict, RBAC enforcement, auth flows), so that I can build Playwright test suites covering all critical paths.

- As a QA engineer, I want the testing pipeline order (lint → type-check → unit → integration → E2E → load), so that I can configure CI/CD stages correctly.

**DevOps / Deploying Engineer**

- As a deploying engineer, I want Nginx, PM2, and GitHub Actions configurations documented, so that I can set up staging and production environments without Docker.

- As a deploying engineer, I want the monitoring stack (Prometheus, Grafana, Sentry, UptimeRobot) and health check endpoint specified, so that I can configure observability before launch.

---

## Functional Requirements

- **System Architecture & Project Structure** (Priority: P0 — Critical)
  - **Three-Tier Decomposition:** Client Tier (Next.js 14 + React+Vite), API Tier (Express 4 + Prisma), Data Tier (PostgreSQL 15 + Redis 7 + S3) with Nginx reverse proxy and PM2 process management.

  - **Monorepo Layout:** Three deployable units (`frontend/`, `admin/`, `backend/`) with shared TypeScript types, no Docker, GitHub Actions CI/CD.

  - **Service Layer Pattern:** Every backend domain follows Controller → Service → Prisma Client chain with middleware interception.

- **Backend Service Layer** (Priority: P0 — Critical)
  - **Auth Service:** Registration with bcrypt(12), JWT access tokens (15m) + Redis-backed refresh tokens (7d), email verification, password reset, RBAC enforcement via `authorize()` middleware.

  - **Property Service:** Dynamic Prisma `where` clause composition from query params, Redis-cached featured/slug lookups, admin CRUD with audit logging and cache invalidation.

  - **Booking Service:** Atomic `prisma.$transaction` for double-booking prevention (check availability → reserve unit → create booking in single transaction), cancel with unit restoration, admin status updates with notifications.

  - **Search Service:** Full-text search via `prisma.$queryRaw` with PostgreSQL `tsvector`/`tsquery`, combined with Prisma filter composition, Redis-cached results (3min TTL).

  - **Cache Service:** ioredis wrapper with `get/set/del/delPattern`, graceful degradation on Redis unavailability.

  - **Notification Service:** In-app notifications via Prisma + email via Nodemailer with MJML templates, locale-aware (AR/EN).

  - **Image Service:** Multer → Sharp (resize, WebP, LQIP thumbnail) → S3 upload pipeline with CDN URL construction.

- **API Route Definitions** (Priority: P0 — Critical)
  - **Auth Routes (9 endpoints):** register, login, logout, refresh-token, forgot-password, reset-password, verify-email, me (GET/PUT), me/password — all under `/api/v1/auth/`.

  - **Property Routes (8 endpoints):** properties (list/featured/slug), units, developers, locations, search — all under `/api/v1/`.

  - **Booking Routes (4 endpoints):** create, list, detail, cancel — all under `/api/v1/bookings/`.

  - **Favorite & Notification Routes (7 endpoints):** CRUD favorites, list/count/read notifications.

  - **Admin Routes (22 endpoints):** Full CRUD for users, properties, units, images, bookings, developers, content pages, plus analytics — all under `/api/v1/admin/`, requiring ADMIN or SUPER_ADMIN role.

- **Middleware Chain** (Priority: P0 — Critical)
  - **Global Stack:** morgan → helmet → cors (whitelist) → express.json (10mb) → express.urlencoded → express-rate-limit (100 req/min, Redis-backed) → routes.

  - **Auth Middleware:** JWT verification from Bearer header or cookie, payload attachment to `req.user`, silent refresh attempt on expiry.

  - **Authorization Middleware:** Factory `authorize(...roles)` checking `req.user.role` against allowed roles.

  - **Validation Middleware:** Factory `validate(zodSchema)` running `safeParse` and returning 400 with field-level errors.

  - **Error Handler:** Global catch-all mapping AppError subclasses to HTTP codes, consistent `{success, error: {code, message, details}}` format.

- **Frontend — Customer Website** (Priority: P0 — Critical)
  - **State Architecture:** Zustand for auth/UI/booking wizard state, TanStack Query for server state (properties, bookings, favorites) with caching and refetch.

  - **API Client:** Axios with request interceptor (Bearer token injection) and response interceptor (401 → silent refresh → retry).

  - **Key Pages:** Home (ISR, 60s), Property Listings (SSR with URL-driven filters), Property Detail (ISR, 30s), Booking Wizard (4-step client component), User Dashboard (CSR, protected), Auth pages.

  - **i18n:** next-intl with `ar.json`/`en.json`, RTL via `dir` attribute, Inter + Noto Kufi Arabic fonts.

- **Frontend — Admin Dashboard** (Priority: P0 — Critical)
  - **Routing:** React Router v6 with AdminAuthGuard, AdminLayout (collapsible sidebar 260px/64px + sticky header).

  - **Dashboard Overview:** 4 KPI cards + 4 Recharts charts (Booking Trends, Popular Properties, User Growth, Revenue by City) + Recent Activity DataGrid.

  - **Management Pages:** MUI DataGrid with server-side pagination for Properties, Bookings, Users, Developers; PropertyForm with 5-tab MUI Stepper; Booking Detail modal with status update + notification trigger.

  - **Content CMS:** Rich text editor (TipTap/Quill) with bilingual EN/AR tabs.

- **Prisma Schema** (Priority: P0 — Critical)
  - **12 Models:** User, Developer, Location, Property, Unit, PropertyImage, UnitImage, Booking, Favorite, Notification, ContentPage, AuditLog.

  - **8 Enums:** UserRole, UserStatus, PropertyType, PropertyStatus, UnitType, UnitAvailability, BookingStatus, NotificationType.

  - **Indexes:** 20+ `@@index` decorators on foreign keys, status fields, price, availability, and composite `[userId, isRead]` for notification queries.

- **Authentication & Security** (Priority: P0 — Critical)
  - **Two-Token System:** JWT access (15m, memory-only) + refresh (7d, httpOnly Secure SameSite=Strict cookie, SHA-256 hashed in Redis).

  - **Security Headers:** Helmet with CSP, HSTS, X-Frame-Options DENY, nosniff.

  - **CORS:** Whitelist-only, credentials enabled, no wildcard.

  - **Rate Limiting:** Global 100/min, auth 5/min, Redis-backed.

  - **SQL Injection:** Zero risk via Prisma parameterized queries; `$queryRaw` uses `Prisma.sql` template literals.

- **Caching Strategy** (Priority: P1 — High)
  - **9 Cache Key Types:** properties:featured (5min), property:{slug} (2min), locations:all (60min), developers:all (60min), search:{hash} (3min), refresh:{userId} (7d), ratelimit:{ip} (1min), pwreset:{token} (1hr), emailverify:{token} (24hr).

  - **Invalidation:** Event-driven in service layer on admin mutations; graceful degradation on Redis unavailability.

- **Testing Strategy** (Priority: P1 — High)
  - **Unit Tests (Jest):** 80%+ service layer coverage, mocked Prisma + Redis.

  - **Integration Tests (Jest + Supertest):** Full HTTP cycle against test database with `prisma migrate reset`.

  - **E2E Tests (Playwright):** 4 critical flows including booking conflict scenario.

  - **Load Tests (k6):** 500 VUs, 10min, p95 <2s, error rate <1%.

- **Deployment & Infrastructure** (Priority: P1 — High)
  - **No Docker:** Native PostgreSQL + Redis installs or managed cloud services.

  - **PM2 Cluster Mode:** 3 apps (api with max instances, web with 2 instances, admin with serve).

  - **Nginx:** Reverse proxy with SSL termination, gzip, security headers.

  - **Monitoring:** Prometheus + Grafana + Sentry + UptimeRobot + health check endpoint.

  - **Backups:** Daily pg_dump to S3 (30d retention), Redis RDB every 6hr (7d retention), S3 cross-region replication.

---

## User Experience

**Entry Point & First-Time User Experience**

- Engineers clone the `deyar/` monorepo and run `npm install` in each of the three directories (`frontend/`, `admin/`, `backend/`).

- Backend engineers copy `.env.example` to `.env`, configure `DATABASE_URL` (local PostgreSQL or Neon/Supabase), `REDIS_URL` (local Redis or Upstash), and run `npx prisma migrate dev` then `npx prisma db seed` to have a working database with sample data.

- Frontend developers start the Next.js dev server (`npm run dev` on port 3000) and the API (`npm run dev` on port 4000); the Axios API client auto-connects via `NEXT_PUBLIC_API_URL`.

- The annotated directory tree and service layer documentation serve as the onboarding guide — engineers locate any module within 3 levels of nesting.

**Core Experience**

- **Step 1:** Engineer identifies the domain to work on (Auth, Property, Booking, etc.).
  - Locates the corresponding route file in `backend/src/routes/`, controller in `controllers/`, and service in `services/`.

  - Reviews the middleware chain documented for that route group (public vs authenticated vs admin).

  - Checks the Prisma schema for the relevant models and their relations/indexes.

- **Step 2:** Engineer implements the service method following the established pattern.
  - Service receives validated data from controller (Zod schema already applied by `validateRequest` middleware).

  - Service calls Prisma Client for database operations, uses `cacheService` for Redis read/write where specified in the cache inventory.

  - For booking operations, service uses `prisma.$transaction` with the exact pattern documented in the Booking Service section.

  - Service throws typed errors (`NotFoundError`, `ConflictError`, etc.) — the global `errorHandler` middleware maps them to HTTP responses.

- **Step 3:** Engineer implements the frontend component consuming the API.
  - Uses TanStack Query hooks (`useQuery`/`useMutation`) for server state, with query keys matching the cache invalidation patterns.

  - For the booking wizard, uses the Zustand `bookingStore` to persist state across steps, with React Hook Form + Zod for form validation.

  - For i18n, wraps all user-facing strings in `useTranslations()` calls from next-intl, references `messages/ar.json` and `messages/en.json`.

- **Step 4:** Engineer writes tests following the testing strategy.
  - Unit tests mock Prisma Client and Redis, asserting service logic in isolation.

  - Integration tests use Supertest against a real test database, with `prisma migrate reset` in `beforeAll`.

  - Pushes PR → GitHub Actions runs lint → type-check → unit → integration → build check automatically.

- **Step 5:** Code deploys through the CI/CD pipeline.
  - Merge to `staging` → SSH deploy → `git pull` → `npm ci` → `prisma migrate deploy` → `pm2 reload all`.

  - Merge to `main` → manual approval → same deploy to production.

  - Monitoring (Prometheus, Sentry, UptimeRobot) confirms healthy deployment.

**Advanced Features & Edge Cases**

- **Booking double-booking prevention:** Two simultaneous booking requests for the same unit — the Prisma `$transaction` ensures only one succeeds (serializable isolation within the interactive transaction); the second receives a 409 Conflict error. Frontend handles 409 by showing a toast "Unit is no longer available" and redirecting to the property page.

- **Redis unavailability:** All services using `cacheService` fall back to direct Prisma queries. The ioredis client logs connection failures but does NOT crash the application. Retry strategy uses exponential backoff up to 5 retries.

- **JWT expiry during active session:** Axios response interceptor catches 401, attempts silent refresh via httpOnly cookie, retries the original request if refresh succeeds, and only redirects to login if refresh also fails.

- **Concurrent admin property edits:** Last-write-wins with `updatedAt` field; Prisma's `@updatedAt` auto-updates on every mutation. Future enhancement: optimistic concurrency with version field.

- **S3 upload failure:** If S3 upload fails after Sharp processing, no database record is created (fail-fast); API returns 502 with retry suggestion. If Sharp processing fails on corrupt image, API returns 422 "Invalid image format."

- **Full-text search with Arabic content:** PostgreSQL tsvector indexes on `title`, `title_ar`, `description`, `description_ar`, `city`, `district` — the `$queryRaw` query uses `plainto_tsquery` which handles Arabic stemming via PostgreSQL's text search configuration.

**UI/UX Highlights**

- **RTL-first design:** Tailwind CSS `rtl:` variant prefix for directional overrides (margins, padding, text alignment). HTML `dir="rtl"` and `lang="ar"` set at layout level for Arabic locale.

- **Font strategy:** Inter for English content, Noto Kufi Arabic for Arabic content — loaded via Next.js font optimization with `font-display: swap`.

- **LQIP image loading:** All property images display a 32px blurred WebP thumbnail immediately, then progressive-load the full-resolution WebP image — eliminates layout shift (CLS = 0).

- **Responsive breakpoints:** Tailwind defaults — `sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px`. PropertyGrid switches from 1 column (mobile) → 2 (tablet) → 3 (desktop). Admin sidebar collapses to icon-only on screens below `lg`.

- **Accessibility:** All interactive elements have `aria-label` attributes. Color contrast meets WCAG AA. Keyboard navigation supported throughout booking wizard. Focus trap in modals.

- **Skeleton loading:** Every data-dependent component renders a Skeleton placeholder (matching final layout dimensions) while TanStack Query fetches data — no blank screens.

---

## Narrative

Ahmad is a senior full-stack engineer joining the DEYAR project on day one. He clones the monorepo, opens this SDD, and within 30 minutes has his local environment running — PostgreSQL seeded via `npx prisma db seed`, Redis connected, and all three applications serving on their respective ports. No Docker, no container orchestration, no 20-minute image builds.

His first task is implementing the booking cancellation endpoint. He opens the SDD, finds the Booking Service section, and sees the exact pattern: verify ownership, check status equals PENDING, then `prisma.$transaction` to update booking status to CANCELLED and restore unit availability to AVAILABLE. He locates the route definition (`PUT /bookings/:id/cancel`), notes the middleware chain (`authenticate` → `validateRequest`), and implements the endpoint in under two hours.

Meanwhile, Sarah, the frontend developer, is building the booking wizard. She references the Frontend Design section, sees that `bookingStore` (Zustand) persists wizard state across four steps, that Step 2 uses React Hook Form with Zod validation pre-filled from `authStore.user`, and that the submit action must handle 409 Conflict errors with a toast and redirect. She implements the complete wizard in a day, confident that every edge case — unauthenticated user redirect, unit unavailability, form validation — is explicitly documented.

By the end of week one, the team has eight endpoints live, five pages rendering, and 85% test coverage on the service layer. The SDD eliminated architectural ambiguity, allowing the small team to move at startup speed.

---

## Success Metrics

### User-Centric Metrics

- **Developer onboarding time:** New engineer from clone to first successful API request in under 30 minutes — measured by tracking onboarding sessions.

- **Code review turnaround:** PRs follow documented patterns consistently, reducing review cycles to under 2 rounds — measured via GitHub PR metrics.

- **Component reuse rate:** 80%+ of UI built from documented component library (`ui/`, `property/`, `booking/`) — measured by component import analysis.

### Business Metrics

- **Feature delivery velocity:** 2–3 features per engineer per week during active development phases — measured via sprint velocity tracking.

- **Zero booking conflicts in production:** No double-booking incidents attributable to race conditions — measured via AuditLog and error monitoring.

- **Deployment frequency:** Minimum 3 production deploys per week with zero rollbacks — measured via GitHub Actions deploy history.

### Technical Metrics

- **API p95 response time:** <500ms for property search, <200ms for cached endpoints, <1s for booking creation — measured via Prometheus histograms.

- **Test coverage:** 80%+ on backend service layer, 100% E2E coverage on booking critical path — measured via Jest coverage reports and Playwright test results.

- **Uptime:** 99.5%+ availability — measured via UptimeRobot.

- **Error rate:** <0.1% 5xx errors — measured via Sentry and Prometheus counters.

### Tracking Plan

- `api.request.duration` — Prometheus histogram for every API request (method, path, status code)

- `api.request.count` — Prometheus counter by endpoint and status code

- `booking.created` — Custom event logged on successful booking transaction

- `booking.conflict` — Custom event logged on 409 Conflict (double-booking attempt)

- `cache.hit` / `cache.miss` — Redis cache hit rate per key pattern

- `auth.login.success` / `auth.login.failure` — Authentication attempt tracking

- `image.upload.duration` — Time from Multer receive to S3 upload complete

- `prisma.query.duration` — Prisma query timing (development mode logging)

- `deploy.duration` — GitHub Actions workflow total time per deploy

- `test.coverage.backend` — Jest coverage percentage per CI run

---

## Technical Considerations

### Technical Needs

**System Architecture (Three-Tier, Docker-Free)**

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT TIER                               │
│  ┌─────────────────────────┐  ┌──────────────────────────────┐  │
│  │  Customer Website        │  │  Admin Dashboard              │  │
│  │  Next.js 14 App Router   │  │  React 18 + Vite + MUI 5     │  │
│  │  Tailwind CSS + Zustand  │  │  React Router v6 + Zustand   │  │
│  │  TanStack Query          │  │  TanStack Query + Recharts   │  │
│  │  next-intl (AR/EN)       │  │  MUI DataGrid                │  │
│  │  Port 3000               │  │  Port 3001                   │  │
│  └────────────┬─────────────┘  └──────────────┬───────────────┘  │
└───────────────┼────────────────────────────────┼─────────────────┘
                │  HTTPS (Nginx)                 │
┌───────────────┼────────────────────────────────┼─────────────────┐
│               ▼          API TIER              ▼                  │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │              REST API Gateway (Port 4000)                  │   │
│  │              Node.js 18 + Express 4 + TypeScript           │   │
│  │  ┌──────────┬──────────┬──────────┬──────────┬──────────┐ │   │
│  │  │  Auth    │ Property │ Booking  │  Admin   │ Notific. │ │   │
│  │  │ Service  │ Service  │ Service  │ Service  │ Service  │ │   │
│  │  └──────────┴──────────┴──────────┴──────────┴──────────┘ │   │
│  │  Middleware: Helmet│CORS│RateLimit│Auth│Validate│ErrorHandler│  │
│  └────────┬─────────────────┬────────────────────┬───────────┘   │
└───────────┼─────────────────┼────────────────────┼───────────────┘
            │                 │                    │
┌───────────┼─────────────────┼────────────────────┼───────────────┐
│           ▼    DATA TIER    ▼                    ▼                │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐  │
│  │ PostgreSQL 15 │  │   Redis 7    │  │  AWS S3 / MinIO        │  │
│  │ via Prisma    │  │   Cache +    │  │  + CDN (CloudFront/    │  │
│  │ Client        │  │   Sessions   │  │    Cloudflare)         │  │
│  │ 12 models     │  │   Rate Limit │  │  Images + Floor Plans  │  │
│  │ 8 enums       │  │              │  │                        │  │
│  └──────────────┘  └──────────────┘  └────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────────┐
│                     INFRASTRUCTURE LAYER                          │
│  Nginx (reverse proxy + SSL) │ PM2 (process manager, cluster)    │
│  GitHub Actions (CI/CD)      │ Prometheus + Grafana (monitoring)  │
│  Sentry (error tracking)     │ UptimeRobot (availability)        │
└──────────────────────────────────────────────────────────────────┘
```

**Key Design Decisions:**

1. **Stateless API** — all auth state carried in JWT tokens; no server-side sessions. Redis stores only refresh token hashes and cache data.

2. **Prisma as sole ORM** — no raw SQL except `$queryRaw` for PostgreSQL full-text search using `Prisma.sql` template literals (still parameterized).

3. **No Docker** — local dev uses native PostgreSQL + Redis installs (Homebrew/apt) or managed cloud (Neon/Supabase + Upstash). Production uses managed database services.

4. **Monorepo with three deployable units:** `frontend/`, `admin/`, `backend/` — independently buildable and deployable.

5. **Service layer pattern** — controllers handle HTTP parsing and response formatting, services contain all business logic and orchestration, Prisma Client handles data access.

### Integration Points

- **PostgreSQL 15** via Prisma Client — sole relational database, managed via `prisma migrate dev/deploy`, seeded via `prisma/seed.ts`

- **Redis 7** via ioredis — caching (property/search data), refresh token storage, rate limiting counters, password reset and email verification tokens

- **AWS S3 / MinIO** via aws-sdk — image and floor plan storage with CDN distribution via CloudFront or Cloudflare

- **Nodemailer** — transactional email for booking confirmations, status updates, password resets, email verification; MJML/React Email templates with AR/EN locale support

- **Sentry** — error tracking for both backend (`@sentry/node`) and frontend (`@sentry/nextjs`) with source map uploads in CI

- **Prometheus** — Node.js metrics via `prom-client` exposed at `/metrics` endpoint; scraped by Grafana dashboards

- **UptimeRobot** — external HTTP health checks on `www.deyar.com` and `api.deyar.com/health` every 1 minute

- **GitHub Actions** — CI/CD pipeline for lint, test, build, and deploy across staging and production

### Data Storage & Privacy

- **PostgreSQL** stores all relational data: users (with hashed passwords), properties, units, bookings, favorites, notifications, content pages, audit logs. Prisma schema defines 12 models with 20+ indexes for query performance.

- **Redis** stores ephemeral data only: cached query results (3–60min TTL), refresh token hashes (7d TTL), rate limit counters (1min TTL), password reset tokens (1hr TTL), email verification tokens (24hr TTL). No PII persisted in Redis beyond hashed tokens.

- **S3** stores media files: property images (WebP, max 5MB), LQIP thumbnails, floor plans (max 10MB), developer logos. All files served through CDN with public-read ACL.

- **Audit Log** records all admin actions (entity type, entity ID, action, user ID, IP address, timestamp) for compliance and security review.

- **Password storage:** bcrypt with 12 salt rounds. Passwords never logged, never returned in API responses.

- **GDPR/Privacy considerations:** User soft-delete (status=DELETED) preserves referential integrity while removing PII. Email verification required before account activation. All API responses exclude `passwordHash` field.

### Scalability & Performance

- **Expected load:** 500 concurrent users initially, scaling to 2,000+ in Phase 2. Property search and listing pages receive 80% of traffic.

- **Caching strategy:** Redis eliminates database load for featured properties (5min), individual property pages (2min), search results (3min), locations (60min), developers (60min). Cache hit rate target: 70%+.

- **Database optimization:** Prisma `@@index` on all foreign keys, filter fields (propertyType, status, availability, price), and composite indexes (`[userId, isRead]` for notifications). `skip/take` pagination prevents full table scans.

- **PM2 cluster mode:** Backend API runs with `instances: 'max'` (all CPU cores), Next.js with 2 instances. Stateless JWT design enables horizontal scaling without session affinity.

- **Image optimization:** Sharp converts all uploads to WebP (85% quality), generates LQIP thumbnails (400×267, 60% quality, blurred) for instant loading. CDN caches all media globally.

- **Full-text search:** PostgreSQL `tsvector`/`tsquery` with GIN indexes enables sub-100ms text search across Arabic and English property content without external search engines.

### Potential Challenges

- **Prisma interactive transaction performance:** `$transaction` with serializable-like behavior may cause lock contention under heavy booking load. Mitigation: transactions are scoped to single-unit operations (fast), and units rarely receive simultaneous booking attempts.

- **Redis single point of failure:** If Redis goes down, all cached data is unavailable and rate limiting stops working. Mitigation: graceful degradation in cacheService (fall back to Prisma), and consider Redis Sentinel or managed Redis with automatic failover for production.

- **Arabic full-text search quality:** PostgreSQL's built-in Arabic stemming is limited compared to Elasticsearch. Mitigation: acceptable for Phase 1 with property-level search; consider Meilisearch for Phase 2 if search quality feedback is negative.

- **Image processing memory:** Sharp operations on large images (5–10MB) consume significant memory in the Node.js process. Mitigation: Multer memoryStorage with strict file size limits, PM2 cluster mode distributes load across processes, and `--max-old-space-size` flag if needed.

- **Monorepo build times:** Three separate `npm install` and build processes. Mitigation: GitHub Actions caches `node_modules` per directory; builds run in parallel in CI.

---

## Milestones & Sequencing

### Project Estimate

**Large: 8–10 weeks** — Full platform with three deployable units, 12 Prisma models, 50+ API endpoints, bilingual customer website, admin dashboard with analytics, CI/CD pipeline, and monitoring stack.

### Team Size & Composition

**Small Team: 3–4 people total**

- **1 Full-Stack Lead** (backend-heavy): Prisma schema, all backend services, API routes, middleware, auth system, CI/CD, deployment

- **1 Frontend Engineer** (Next.js): Customer website, all pages, booking wizard, i18n, Zustand/TanStack Query integration

- **1 Frontend Engineer** (React): Admin dashboard, MUI DataGrid pages, Recharts analytics, property form, CMS

- **1 QA/DevOps** (part-time or shared): Test suite setup, Playwright E2E, Nginx/PM2 config, monitoring setup

### Suggested Phases

**Phase 1 — Foundation & Data Layer (Week 1–2)**

- Key Deliverables:
  - Full-Stack Lead: Complete Prisma schema (12 models, 8 enums, all indexes), `prisma migrate dev`, seed script with sample Saudi properties/developers/locations. Express app skeleton with global middleware chain (helmet, cors, rate limiter, error handler). Auth service complete (register, login, refresh, logout, password reset, email verification).

  - Frontend Engineer (Next.js): Monorepo setup, Next.js 14 project with App Router, `[locale]` routing, next-intl configuration with `ar.json`/`en.json`, Tailwind + RTL setup, Zustand auth store, Axios API client with interceptors.

  - Frontend Engineer (React): Vite project setup, React Router v6 with AdminAuthGuard, AdminLayout (sidebar + header), MUI theme configuration, Zustand admin auth store.

- Dependencies: `.env.example` with all required variables, PostgreSQL + Redis running (local or managed cloud).

**Phase 2 — Core API & Customer Pages (Week 3–5)**

- Key Deliverables:
  - Full-Stack Lead: Property service (CRUD + search + filters + featured), Booking service (create with `$transaction`, list, cancel), Favorite service, Notification service, Image service (Multer → Sharp → S3), Cache service with full Redis key inventory. All 50+ API routes implemented and documented.

  - Frontend Engineer (Next.js): Home page (ISR, hero + featured + search), Property Listings (SSR, FilterPanel, PropertyGrid, ViewToggle), Property Detail (ISR, gallery, unit table, sticky sidebar, favorite button), Booking Wizard (4 steps), User Dashboard (bookings, favorites, profile, notifications), all Auth pages.

  - QA/DevOps: Jest + Supertest test infrastructure, unit tests for auth + booking services, integration test for booking conflict scenario.

- Dependencies: Phase 1 API + auth complete.

**Phase 3 — Admin Dashboard & CMS (Week 6–7)**

- Key Deliverables:
  - Full-Stack Lead: Admin routes (22 endpoints), analytics aggregation queries, audit log service. Admin-specific rate limiting and RBAC enforcement tests.

  - Frontend Engineer (React): Dashboard Overview (KPIs + 4 charts), Property Management (DataGrid + 5-tab form + image upload), Booking Management (DataGrid + detail modal + status update), User Management, Developer Management, Content CMS (TipTap editor, bilingual), Analytics page (Recharts + date range picker).

  - QA/DevOps: E2E tests (Playwright) for booking flow, admin property creation, RBAC enforcement. Component tests for BookingWizard and FilterPanel.

- Dependencies: Phase 2 API + customer website complete.

**Phase 4 — Testing, Optimization & Staging (Week 8–9)**

- Key Deliverables:
  - Full-Stack Lead: Performance optimization (Prisma query analysis, Redis cache tuning, N+1 query elimination), security audit (Helmet headers, CORS review, rate limit testing), health check endpoint.

  - QA/DevOps: k6 load test (500 VUs, 10min), full E2E suite green, 80%+ unit test coverage confirmed. Staging environment setup: Nginx config, PM2 ecosystem.config.js, SSL via Certbot, Prometheus + Grafana dashboards, Sentry project configuration, UptimeRobot monitors.

  - Both Frontend Engineers: Bug fixes from QA, performance optimization (Lighthouse audit, LQIP implementation verification, bundle size analysis), accessibility review.

- Dependencies: All features complete from Phases 2–3.

**Phase 5 — Production Launch (Week 10)**

- Key Deliverables:
  - Full-Stack Lead: Production database provisioning (RDS/Supabase), `prisma migrate deploy` on production, seed production data, S3 bucket + CloudFront distribution, DNS configuration (deyar.com, api.deyar.com, staging.deyar.com).

  - QA/DevOps: GitHub Actions production deploy workflow with manual approval gate, backup strategy activated (daily pg_dump to S3, Redis RDB snapshots), monitoring verified (all dashboards green, Sentry alerts configured, UptimeRobot notifications to Slack + email).

  - All: Smoke test on production, final sign-off.

**Phase 5 — Production Launch (Week 10)**

- Key Deliverables:
  - Full-Stack Lead: Production database provisioning (RDS/Supabase), `prisma migrate deploy` on production, seed production data, S3 bucket + CloudFront distribution, DNS configuration (deyar.com, api.deyar.com, staging.deyar.com).

  - QA/DevOps: GitHub Actions production deploy workflow with manual approval gate, backup strategy activated (daily pg_dump to S3, Redis RDB snapshots), monitoring verified (all dashboards green, Sentry alerts configured, UptimeRobot notifications to Slack + email).

  - All: Smoke test on production, final sign-off.

- Dependencies: Staging fully tested, all E2E + load tests passing.

---

## Frontend Component Tree — Customer Website

```
app/
├── [locale]/                         # next-intl locale routing (ar / en)
│   ├── layout.tsx                    # HTML dir + lang, fonts, Providers (Query + Auth)
│   ├── page.tsx                      # Homepage (ISR 60s)
│   │   ├── HeroSection               # Search bar + background image
│   │   │   └── SearchBar             # City / Type / Budget dropdowns
│   │   ├── FeaturedProperties        # Horizontal carousel (ISR)
│   │   │   └── PropertyCard          # Image, title, location, price, developer logo
│   │   ├── PopularLocations          # City cards grid
│   │   ├── StatsCounter              # 500+ Properties animated counter
│   │   └── DeveloperShowcase         # Developer logo carousel
│   ├── properties/
│   │   ├── page.tsx                  # Listings (SSR — URL filter params)
│   │   │   ├── FilterPanel           # City, type, price slider, bedrooms, developer
│   │   │   ├── ViewToggle            # Grid / List / Map
│   │   │   ├── SortSelect            # Newest / Price / Area
│   │   │   ├── ActiveFilterChips     # Dismissible filter tags
│   │   │   ├── PropertyGrid          # Responsive card grid
│   │   │   │   └── PropertyCard      # 16:10 image, hover lift, favourite toggle
│   │   │   ├── PropertyList          # List-view rows
│   │   │   ├── MapView               # Leaflet + clustered markers + price badge
│   │   │   └── Pagination            # Page controls
│   │   └── [slug]/
│   │       ├── page.tsx              # Property detail (ISR 30s)
│   │       │   ├── ImageGallery      # Main + thumbnail strip + lightbox
│   │       │   ├── PropertyHeader    # Title, developer, location, type badge
│   │       │   ├── AmenitiesGrid     # Icon + label grid
│   │       │   ├── PropertyMap       # Embedded Leaflet/Google Maps
│   │       │   ├── UnitTable         # Unit list with status badges + Book Now
│   │       │   ├── FloorPlanViewer   # Full-screen floor plan
│   │       │   ├── DeveloperCard     # Logo, description, contact
│   │       │   └── BookingSidebar    # Sticky: price, unit count, Book CTA (desktop)
│   │       └── book/
│   │           └── page.tsx          # Booking wizard (CSR — no SSR needed)
│   │               ├── WizardProgress # Step indicator (1–4)
│   │               ├── Step1UnitSelect
│   │               ├── Step2Details   # RHF + Zod, pre-filled from authStore
│   │               ├── Step3Review    # Summary + Terms checkbox
│   │               └── Step4Confirm  # Animated checkmark + reference + CTAs
│   ├── search/
│   │   └── page.tsx                  # Full-text search results (SSR)
│   ├── developers/
│   │   ├── page.tsx                  # Developer directory
│   │   └── [id]/page.tsx             # Developer profile + properties
│   ├── dashboard/                    # Protected (requires auth)
│   │   ├── layout.tsx                # Sidebar (desktop) + bottom tabs (mobile)
│   │   ├── bookings/page.tsx         # Booking cards + status tabs + cancel
│   │   ├── favorites/page.tsx        # Saved properties grid
│   │   ├── notifications/page.tsx    # Notification list + mark-read
│   │   └── profile/page.tsx          # Edit profile, change password
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── forgot-password/page.tsx
│   ├── about/page.tsx                # ContentPage (ISR)
│   ├── faq/page.tsx                  # ContentPage accordion
│   ├── terms/page.tsx                # ContentPage
│   ├── privacy/page.tsx              # ContentPage
│   └── contact/page.tsx             # Form + embedded map
└── components/
    ├── ui/                           # Design-system primitives
    │   ├── Button.tsx
    │   ├── Input.tsx
    │   ├── Select.tsx
    │   ├── Modal.tsx
    │   ├── Toast.tsx
    │   ├── Skeleton.tsx
    │   ├── Badge.tsx
    │   └── PriceSlider.tsx
    ├── property/
    │   ├── PropertyCard.tsx
    │   ├── PropertyGrid.tsx
    │   ├── ImageGallery.tsx
    │   ├── UnitTable.tsx
    │   ├── FilterPanel.tsx
    │   └── MapView.tsx
    ├── booking/
    │   ├── WizardProgress.tsx
    │   ├── Step1UnitSelect.tsx
    │   ├── Step2Details.tsx
    │   ├── Step3Review.tsx
    │   └── Step4Confirm.tsx
    └── common/
        ├── Header.tsx               # Nav + language toggle + notification bell
        ├── Footer.tsx
        ├── FavoriteButton.tsx       # Optimistic toggle
        ├── NotificationBell.tsx     # Unread badge + dropdown
        ├── LanguageToggle.tsx
        ├── OfflineBanner.tsx
        └── SessionExpiredModal.tsx
```

---

## Frontend Component Tree — Admin Dashboard

```
src/
├── App.tsx                           # BrowserRouter + QueryClient + MUI Theme
├── router.tsx                        # Route definitions + AdminAuthGuard
├── theme.ts                          # MUI theme override (DEYAR Blue primary)
├── pages/
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx             # KPI cards + 4 Recharts charts + Recent Activity
│   ├── PropertiesPage.tsx            # MUI DataGrid + search/filter
│   ├── PropertyFormPage.tsx          # 5-tab MUI Stepper (General/Media/Units/Amenities/Settings)
│   ├── PropertyUnitsPage.tsx         # Unit CRUD for a property
│   ├── BookingsPage.tsx              # DataGrid + status filter + detail modal
│   ├── UsersPage.tsx                 # DataGrid + suspend/activate/delete
│   ├── DevelopersPage.tsx            # DataGrid + developer CRUD
│   ├── DeveloperFormPage.tsx
│   ├── ContentPagesPage.tsx          # TipTap rich text editor (bilingual tabs)
│   ├── PageFormPage.tsx
│   ├── AnalyticsPage.tsx             # Date-range picker + 4 Recharts charts
│   └── SettingsPage.tsx
├── components/
│   ├── layout/
│   │   ├── AdminLayout.tsx           # Collapsible 260px/64px sidebar + sticky header
│   │   ├── AdminSidebar.tsx
│   │   └── AdminHeader.tsx
│   ├── dashboard/
│   │   ├── StatsCard.tsx             # KPI value + growth indicator
│   │   ├── BookingTrendChart.tsx     # Recharts LineChart
│   │   ├── PopularPropertiesChart.tsx # Recharts BarChart
│   │   ├── UserGrowthChart.tsx       # Recharts LineChart
│   │   └── RevenueByCityChart.tsx    # Recharts PieChart/DonutChart (optional)
│   └── common/
│       ├── PageHeader.tsx
│       ├── StatusChip.tsx            # Coloured status badge
│       ├── ConfirmDialog.tsx         # Reusable confirmation modal
│       └── ImageUploader.tsx         # Drag-and-drop with preview + reorder
├── hooks/
│   ├── use-admin-auth.ts
│   └── use-queries.ts                # All TanStack Query hooks
├── services/
│   ├── api-client.ts                 # Axios singleton + interceptors
│   ├── auth.service.ts
│   ├── properties.service.ts
│   ├── bookings.service.ts
│   ├── users.service.ts
│   ├── developers.service.ts
│   ├── pages.service.ts
│   └── analytics.service.ts
├── stores/
│   ├── auth-store.ts                 # Zustand (accessToken in memory)
│   └── ui-store.ts                  # Sidebar collapsed state
└── types/
    └── index.ts                      # Domain interfaces (mirrors TSD)
```

---

## Data Flow Diagrams

### 1. Booking Creation Flow

```
Customer Browser
   │
   │ POST /api/v1/bookings { unitId, notes }
   ▼
Nginx (SSL termination, gzip)
   │
   ▼
Express API (Port 4000)
   │ morgan → helmet → cors → json → rate-limit
   │
   ├─ authenticate()          ← Verify JWT from Authorization header
   │    └─ [401 if invalid]
   │
   ├─ validate(createBookingSchema)  ← Zod safeParse body
   │    └─ [400 if invalid]
   │
   ▼
bookingController.create()
   │
   ▼
bookingService.create(userId, { unitId, notes })
   │
   ├─ prisma.$transaction(async tx => {
   │     unit = tx.unit.findUnique(unitId)
   │     if unavailable → throw ConflictError(UNIT_UNAVAILABLE)  → [409]
   │     tx.unit.update(availability = RESERVED)
   │     booking = tx.booking.create(...)
   │     return booking
   │  })
   │
   ├─ [SUCCESS] notificationService.sendBookingCreated(booking)
   │     ├─ prisma.notification.create (in-app)
   │     └─ emailService.send(template: booking-created, locale: user.locale)
   │
   └─ res.status(201).json({ success: true, data: booking })
         └─ referenceNumber: "DYR-20260323-K7M2"
```

### 2. Property Search Flow

```
Browser → GET /api/v1/search?q=شقة&city=Cairo&minPrice=500000
   │
   ▼
Express (no auth required)
   │ validate(propertyQuerySchema, 'query')
   ▼
propertyService.search(params)
   │
   ├─ cacheService.get(`search:${md5(params)}`)
   │     ├─ [HIT]  → return cached result (skip DB)
   │     └─ [MISS] ↓
   │
   ├─ prisma.$queryRaw(tsvector query)   ← Full-text over title + description (AR + EN)
   │     └─ Returns [{id, rank}] ordered by relevance
   │
   ├─ prisma.property.findMany(ids, includes)   ← Fetch full property objects
   │
   ├─ cacheService.set(`search:${md5(params)}`, result, 180)   ← 3-min TTL
   │
   └─ res.json({ success: true, data: results, meta: pagination })
```

### 3. Admin Booking Status Update Flow

```
Admin Browser → PUT /api/v1/admin/bookings/:id/status { status: "CONFIRMED" }
   │
   ▼
authenticate() → authorize('ADMIN', 'SUPER_ADMIN') → validate(updateBookingStatusSchema)
   │
   ▼
bookingAdminController.updateStatus()
   │
   ▼
bookingService.adminUpdateStatus(bookingId, { status, adminNotes }, adminUserId)
   │
   ├─ prisma.booking.update(status, adminNotes)
   │
   ├─ auditLogService.log({ action: 'BOOKING_STATUS_CHANGED', entityType: 'Booking',
   │      entityId, details: { old: 'PENDING', new: 'CONFIRMED' }, userId: adminId, ip })
   │
   ├─ notificationService.create(userId: booking.userId, type: BOOKING_CONFIRMED, ...)
   │
   └─ emailService.send(template: booking-confirmed, to: booking.user.email)
```

---

## PM2 Ecosystem Configuration (`ecosystem.config.js`)

```javascript
module.exports = {
  apps: [
    {
      name: "deyar-api",
      cwd: "./backend",
      script: "dist/app.js",
      instances: "max",
      exec_mode: "cluster",
      env_production: { NODE_ENV: "production", PORT: 4000 },
    },
    {
      name: "deyar-web",
      cwd: "./frontend",
      script: "node_modules/.bin/next",
      args: "start -p 3000",
      instances: 2,
      exec_mode: "cluster",
      env_production: { NODE_ENV: "production" },
    },
    {
      name: "deyar-admin",
      script: "serve",
      args: "-s frontend/dist -l 5173",
      instances: 1,
      env_production: { NODE_ENV: "production" },
    },
  ],
};
```

## Nginx Configuration (Simplified, `deyar.nginx.conf`)

```nginx
# Redirect HTTP → HTTPS
server {
  listen 80;
  server_name deyar.com www.deyar.com api.deyar.com;
  return 301 https://$host$request_uri;
}

# Customer Website
server {
  listen 443 ssl http2;
  server_name deyar.com www.deyar.com;
  ssl_certificate     /etc/letsencrypt/live/deyar.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/deyar.com/privkey.pem;

  gzip on;
  gzip_types text/plain text/css application/json application/javascript;

  add_header X-Frame-Options DENY;
  add_header X-Content-Type-Options nosniff;
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto https;
  }
}

# API
server {
  listen 443 ssl http2;
  server_name api.deyar.com;
  # SSL config (same as above)

  client_max_body_size 10m;   # Image uploads

  location /api/ {
    proxy_pass http://127.0.0.1:4000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto https;
  }

  location /metrics {
    deny all;   # Prometheus scrape from internal network only
  }
}
```
