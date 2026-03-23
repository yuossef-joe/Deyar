# Backend Development Tasks — DEYAR Real Estate Platform

**Developer:** Backend Junior Developer  
**Project Duration:** 5 weeks (Phases 1–4 = MVP, Phase 5 = Post-MVP)  
**Last Updated:** March 23, 2026  
**Technology Stack:** Express.js 4 + Prisma ORM 5 + TypeScript 5 + PostgreSQL 15 + Redis 7 + Zod + JWT

---

## **MVP SCOPE (Priority for Junior Developer)**

Focus on getting these working first:

1. Authentication (register, login, JWT tokens, refresh, email verification, password reset)
2. Property & Unit CRUD (admin-side with bilingual support)
3. Search & Filter (full-text search via PostgreSQL tsvector)
4. Booking system with transactional conflict prevention
5. Notification system (in-app + email)
6. Favorites & User profile management
7. Admin dashboard APIs (users, bookings, analytics, content pages)

**Phase 5 features** (add after MVP is stable):

- Advanced caching with Redis
- Image processing pipeline (Sharp + S3)
- Load testing & performance optimisation
- Monitoring & observability (Sentry, Prometheus)
- CI/CD pipeline (GitHub Actions)

---

## **PHASE 1: PROJECT SETUP, DATABASE & AUTHENTICATION** (Week 1)

### Task 1.1: Complete Project Setup

- [ ] Initialize TypeScript Node.js project: `npm init -y`
- [ ] Install all core dependencies:
  ```bash
  npm install express dotenv cors helmet morgan express-rate-limit
  npm install @prisma/client ioredis zod bcryptjs jsonwebtoken nodemailer
  npm install multer sharp
  npm install -D typescript @types/node @types/express @types/bcryptjs @types/jsonwebtoken @types/morgan @types/multer @types/nodemailer ts-node nodemon prisma
  ```
- [ ] Initialize TypeScript: `npx tsc --init`
- [ ] Configure `tsconfig.json` (target: ES2020, moduleResolution: node, outDir: dist, strict: true)
- [ ] Set up project directory structure:
  ```
  backend/
  ├── prisma/
  │   ├── schema.prisma
  │   └── seed.ts
  ├── src/
  │   ├── app.ts                  # Express app setup (middleware, routes)
  │   ├── server.ts               # HTTP server entry point
  │   ├── config/
  │   │   ├── env.ts              # Environment variable parsing + validation
  │   │   ├── prisma.ts           # Prisma singleton client
  │   │   └── redis.ts            # Redis (ioredis) singleton client
  │   ├── routes/
  │   │   ├── index.ts            # Route aggregator
  │   │   ├── auth.routes.ts
  │   │   ├── property.routes.ts
  │   │   ├── booking.routes.ts
  │   │   ├── favorite.routes.ts
  │   │   ├── notification.routes.ts
  │   │   ├── user.routes.ts
  │   │   └── admin/
  │   │       ├── admin-user.routes.ts
  │   │       ├── admin-property.routes.ts
  │   │       ├── admin-booking.routes.ts
  │   │       ├── admin-developer.routes.ts
  │   │       ├── admin-page.routes.ts
  │   │       └── admin-analytics.routes.ts
  │   ├── controllers/
  │   │   ├── auth.controller.ts
  │   │   ├── property.controller.ts
  │   │   ├── booking.controller.ts
  │   │   ├── favorite.controller.ts
  │   │   ├── notification.controller.ts
  │   │   ├── user.controller.ts
  │   │   └── admin/
  │   │       ├── admin-user.controller.ts
  │   │       ├── admin-property.controller.ts
  │   │       ├── admin-booking.controller.ts
  │   │       ├── admin-developer.controller.ts
  │   │       ├── admin-page.controller.ts
  │   │       └── admin-analytics.controller.ts
  │   ├── services/
  │   │   ├── auth.service.ts
  │   │   ├── property.service.ts
  │   │   ├── booking.service.ts
  │   │   ├── favorite.service.ts
  │   │   ├── notification.service.ts
  │   │   ├── user.service.ts
  │   │   ├── email.service.ts
  │   │   ├── cache.service.ts
  │   │   ├── image.service.ts
  │   │   └── audit-log.service.ts
  │   ├── middleware/
  │   │   ├── authenticate.ts     # JWT verification middleware
  │   │   ├── authorize.ts        # Role-based access (ADMIN, SUPER_ADMIN)
  │   │   ├── validate.ts         # Zod schema validation middleware
  │   │   ├── rate-limit.ts       # Redis-backed rate limiting
  │   │   └── error-handler.ts    # Global error handler
  │   ├── schemas/
  │   │   ├── auth.schema.ts
  │   │   ├── property.schema.ts
  │   │   ├── booking.schema.ts
  │   │   ├── user.schema.ts
  │   │   ├── developer.schema.ts
  │   │   └── page.schema.ts
  │   ├── errors/
  │   │   ├── AppError.ts         # Base error class
  │   │   ├── NotFoundError.ts    # 404
  │   │   ├── ConflictError.ts    # 409
  │   │   ├── UnauthorizedError.ts # 401
  │   │   └── ForbiddenError.ts   # 403
  │   └── utils/
  │       ├── api-response.ts     # Standard { success, data, meta, error } helper
  │       ├── generate-booking-ref.ts  # DYR-YYYYMMDD-XXXX generator
  │       └── slug.ts             # Slug generation from title
  └── .env.example
  ```
- [ ] Create `.env.example` with all environment variables:

  ```env
  # Server
  PORT=4000
  NODE_ENV=development

  # Database
  DATABASE_URL="postgresql://user:password@localhost:5432/deyar?schema=public"

  # Redis
  REDIS_URL="redis://localhost:6379"

  # JWT
  JWT_ACCESS_SECRET=your-access-secret-here
  JWT_REFRESH_SECRET=your-refresh-secret-here
  JWT_ACCESS_EXPIRY=15m
  JWT_REFRESH_EXPIRY=7d

  # CORS
  CORS_ORIGINS=http://localhost:3000,http://localhost:5173

  # Email (SMTP)
  SMTP_HOST=smtp.gmail.com
  SMTP_PORT=587
  SMTP_USER=your-email@gmail.com
  SMTP_PASS=your-app-password
  SMTP_FROM="DEYAR <noreply@deyar.com>"

  # AWS S3 (or MinIO for local dev)
  S3_BUCKET=deyar-media
  S3_REGION=eu-south-1
  S3_ACCESS_KEY=your-access-key
  S3_SECRET_KEY=your-secret-key
  S3_ENDPOINT=http://localhost:9000   # MinIO for local dev

  # CDN
  CDN_BASE_URL=https://cdn.deyar.com

  # Sentry
  SENTRY_DSN=

  # Rate Limiting
  RATE_LIMIT_WINDOW_MS=60000
  RATE_LIMIT_MAX=100
  ```

- [ ] Copy `.env.example` to `.env` and fill in local values
- [ ] Configure nodemon and build scripts in `package.json`:
  ```json
  {
    "scripts": {
      "dev": "nodemon --exec ts-node src/server.ts",
      "build": "tsc",
      "start": "node dist/server.js",
      "lint": "eslint src/",
      "typecheck": "tsc --noEmit"
    }
  }
  ```
- [ ] Test: `npm run dev` starts the server on port 4000

### Task 1.2: Database Schema & Connection

- [ ] Initialize Prisma: `npx prisma init`
- [ ] Configure `DATABASE_URL` in `.env`: `postgresql://user:password@localhost:5432/deyar?schema=public`
- [ ] Copy the complete Prisma schema to `prisma/schema.prisma`
- [ ] Review all 12 models and 8 enums and their relationships

**Complete Prisma Schema Overview:**

**Core User Table:**

1. **User** — Authentication & profile (id, firstName, lastName, email, phone, passwordHash, role, status, isEmailVerified, createdAt, updatedAt)
   - Roles: CUSTOMER, ADMIN, SUPER_ADMIN
   - Status: ACTIVE, SUSPENDED, DELETED
   - Relations: bookings[], favorites[], notifications[], auditLogs[]

**Property & Real Estate Tables:** 2. **Developer** — Real estate developers (id, name, nameAr, description, descriptionAr, logoUrl, contactInfo)

- Relations: properties[]

3. **Location** — Cities & districts (id, city, cityAr, district, districtAr, lat, lng)
   - Relations: properties[]

4. **Property** — Property listings (id, slug, title, titleAr, description, descriptionAr, type, status, isFeatured, amenities JSON, developerId, locationId)
   - Types: APARTMENT, VILLA, OFFICE, SHOP, STUDIO, DUPLEX, PENTHOUSE, TOWNHOUSE
   - Status lifecycle: DRAFT → PUBLISHED → ARCHIVED
   - Relations: developer, location, units[], images[], favorites[], bookings[]

5. **Unit** — Individual units within properties (id, unitIdentifier, type, availability, price, areaSqm, bedrooms, bathrooms, floor, floorPlanUrl, paymentPlan JSON, propertyId)
   - Availability: AVAILABLE, RESERVED, SOLD
   - Relations: property, images[], bookings[]
   - onDelete: Cascade from Property

6. **PropertyImage** — Property gallery images (id, url, lqip, order, propertyId)
   - onDelete: Cascade from Property

7. **UnitImage** — Unit-specific images (id, url, lqip, order, unitId)
   - onDelete: Cascade from Unit

**Booking & Interaction Tables:** 8. **Booking** — Unit reservations (id, referenceNumber, status, notes, adminNotes, cancellationReason, userId, propertyId, unitId)

- Status: PENDING → CONFIRMED / CANCELLED → COMPLETED
- Reference format: DYR-YYYYMMDD-XXXX (e.g., DYR-20260323-K7M2)
- @@unique on referenceNumber
- onDelete: Restrict on user, property, unit

9. **Favorite** — Saved properties (id, userId, propertyId)
   - @@unique([userId, propertyId]) — one favorite per user per property

10. **Notification** — In-app notifications (id, type, title, titleAr, message, messageAr, isRead, userId)
    - Types: BOOKING_CREATED, BOOKING_CONFIRMED, BOOKING_CANCELLED, SYSTEM_ALERT
    - @@index([userId, isRead])

**CMS & System Tables:** 11. **ContentPage** — Admin-editable pages (id, slug, title, titleAr, content, contentAr, isPublished) - Pages: about, faq, terms, privacy

12. **AuditLog** — Admin action trail (id, action, entityType, entityId, details JSON, ipAddress, userId)
    - onDelete: SetNull on user (preserves log if user deleted)

**Important Enums:**

- UserRole: CUSTOMER, ADMIN, SUPER_ADMIN
- UserStatus: ACTIVE, SUSPENDED, DELETED
- PropertyType: APARTMENT, VILLA, OFFICE, SHOP, STUDIO, DUPLEX, PENTHOUSE, TOWNHOUSE
- PropertyStatus: DRAFT, PUBLISHED, ARCHIVED
- UnitType: APARTMENT, VILLA, OFFICE, SHOP, STUDIO, DUPLEX, PENTHOUSE, TOWNHOUSE
- UnitAvailability: AVAILABLE, RESERVED, SOLD
- BookingStatus: PENDING, CONFIRMED, CANCELLED, COMPLETED
- NotificationType: BOOKING_CREATED, BOOKING_CONFIRMED, BOOKING_CANCELLED, SYSTEM_ALERT

- [ ] Generate Prisma Client: `npx prisma generate`
- [ ] Create and run migrations: `npx prisma migrate dev --name init`
- [ ] Create seed file `prisma/seed.ts` for:
  - 1 SUPER_ADMIN user (`admin@deyar.com` / `Admin123!`)
  - 3 Locations (Cairo — New Cairo, Alexandria — Stanley, Giza — 6th October)
  - 3 Developers (with bilingual name/description and logo URLs)
  - 5 Published Properties (with bilingual title/description, amenities JSON, different types)
  - 15–25 Units (mix of AVAILABLE, RESERVED, SOLD across properties)
  - 5 PropertyImages per property (with LQIP placeholders)
  - 4 ContentPages (about, faq, terms, privacy — bilingual, isPublished: true)
- [ ] Configure seed script in `package.json`: `"prisma": { "seed": "ts-node prisma/seed.ts" }`
- [ ] Run seed: `npx prisma db seed`
- [ ] Test database connection: `npx prisma studio` — verify all 12 tables created with correct data
- [ ] Review relationships, indexes, and constraints in Prisma Studio

**Note:** The schema has 12 models with bilingual fields (AR/EN). All string fields ending in `Ar` hold Arabic translations. Focus on getting the core flow (Property → Unit → Booking) working first.

### Task 1.3: Express Server & Middleware Setup

- [ ] Create `src/config/prisma.ts` — Prisma singleton pattern:

  ```typescript
  import { PrismaClient } from "@prisma/client";

  const globalForPrisma = globalThis as unknown as { __prisma?: PrismaClient };

  export const prisma =
    globalForPrisma.__prisma ?? new PrismaClient({ log: ["warn", "error"] });

  if (process.env.NODE_ENV !== "production") globalForPrisma.__prisma = prisma;
  ```

- [ ] Create `src/config/redis.ts` — ioredis singleton:

  ```typescript
  import Redis from "ioredis";

  export const redis = new Redis(process.env.REDIS_URL!);
  ```

- [ ] Create `src/config/env.ts` — Parse and validate all env vars with Zod
- [ ] Create `src/app.ts` with complete Express setup:
  - morgan (logging)
  - helmet (security headers)
  - cors (whitelist `CORS_ORIGINS`)
  - express.json (body limit: 10mb)
  - express.urlencoded
  - Rate limiting (100 req/min, Redis-backed via `rate-limit-redis`)
  - Route mounting under `/api/v1/`
- [ ] Create `src/utils/api-response.ts` — Standard response helper:
  ```typescript
  // Success:  { success: true, data: T, meta?: PaginationMeta }
  // Error:    { success: false, error: { code: string, message: string, details?: any } }
  ```
- [ ] Create custom error classes in `src/errors/`:
  - `AppError` (base class with statusCode + code)
  - `NotFoundError` (404, RESOURCE_NOT_FOUND)
  - `ConflictError` (409, CONFLICT)
  - `UnauthorizedError` (401, UNAUTHORIZED)
  - `ForbiddenError` (403, FORBIDDEN)
  - `ValidationError` (400, VALIDATION_ERROR)
- [ ] Create `src/middleware/error-handler.ts` — Global catch-all error handler:
  - Maps AppError subclasses to HTTP status codes
  - Logs stack trace in development, hides in production
  - Returns consistent `{ success: false, error: { code, message, details } }` format
- [ ] Create `src/middleware/validate.ts` — Zod validation middleware:
  - Accepts Zod schema + source ('body' | 'query' | 'params')
  - On success: passes validated data to `req.body` / `req.query`
  - On failure: returns 400 with Zod error details
- [ ] Create health check endpoint: `GET /api/v1/health`
  - Returns: `{ status: 'ok', timestamp, uptime, database: 'connected', redis: 'connected' }`
  - Check Prisma `$queryRaw('SELECT 1')` and Redis `ping()`
- [ ] Test: server starts, middleware chain works, health check returns 200

### Task 1.4: Complete Authentication System

- [ ] Create Zod schemas in `src/schemas/auth.schema.ts`:
  ```typescript
  // Egyptian phone regex: /^\+20[0-9]{10}$/
  // Password: min 8 chars, 1 uppercase, 1 lowercase, 1 digit
  registerSchema; // { firstName, lastName, email, password, phone? }
  loginSchema; // { email, password }
  forgotPasswordSchema; // { email }
  resetPasswordSchema; // { token, password }
  updateProfileSchema; // { firstName?, lastName?, phone? }
  changePasswordSchema; // { currentPassword, newPassword }
  ```
- [ ] Create `src/services/auth.service.ts` with all auth business logic
- [ ] Create `src/controllers/auth.controller.ts` with all endpoints
- [ ] Create `src/routes/auth.routes.ts` with route definitions
- [ ] Implement all auth endpoints:
  - `POST /api/v1/auth/register` — Create user with bcrypt(12) hashed password, send verification email
  - `POST /api/v1/auth/login` — Verify credentials, return JWT access token (15min) + set httpOnly refresh cookie (7d)
  - `POST /api/v1/auth/logout` — Clear refresh cookie, delete refresh token from Redis
  - `POST /api/v1/auth/refresh` — Verify refresh token from cookie, rotate tokens (issue new access + new refresh)
  - `POST /api/v1/auth/verify-email` — Verify token from email link, set `isEmailVerified: true`
  - `POST /api/v1/auth/forgot-password` — Generate reset token, store SHA-256 hash in Redis (1hr TTL), send reset email
  - `POST /api/v1/auth/reset-password` — Validate token, hash new password, update user, delete Redis token
- [ ] Implement JWT token system:
  - Access token: 15-minute expiry, signed with `JWT_ACCESS_SECRET`, contains `{ userId, role }`
  - Refresh token: 7-day expiry, signed with `JWT_REFRESH_SECRET`, stored as SHA-256 hash in Redis key `refresh:{userId}`
  - Refresh cookie: httpOnly, Secure, SameSite=Strict, path=/api/v1/auth/refresh
- [ ] Create `src/middleware/authenticate.ts` — JWT verification middleware:
  - Extract token from `Authorization: Bearer <token>` header
  - Verify with `JWT_ACCESS_SECRET`
  - Attach `req.user = { userId, role }` to request
  - Return 401 if missing, expired, or invalid
- [ ] Create `src/middleware/authorize.ts` — Role-based access middleware:
  - `authorize('ADMIN', 'SUPER_ADMIN')` — accepts allowed roles as arguments
  - Returns 403 if user's role is not in the allowed list
- [ ] Implement rate limiting on auth endpoints:
  - Login: 5 attempts per 15 minutes per IP
  - Register: 3 attempts per hour per IP
  - Forgot password: 3 attempts per hour per email
- [ ] Create `src/services/email.service.ts` — Basic email sending via Nodemailer:
  - `sendVerificationEmail(to, token)` — email verification link
  - `sendPasswordResetEmail(to, token)` — password reset link
  - Use simple HTML templates for now (fancy templates in Phase 5)
- [ ] Test all authentication flows:
  - Register → verify email → login → access protected route → refresh token → logout
  - Forgot password → reset password → login with new password
  - Invalid credentials → 401
  - Expired token → 401 → silent refresh via cookie
  - Rate limit exceeded → 429

### Task 1.5: User Profile Endpoints

- [ ] Create `src/schemas/user.schema.ts` — Zod schemas for profile updates
- [ ] Create `src/services/user.service.ts`
- [ ] Create `src/controllers/user.controller.ts`
- [ ] Create `src/routes/user.routes.ts`
- [ ] Implement profile endpoints (all require `authenticate` middleware):
  - `GET /api/v1/me` — Return current user profile (exclude passwordHash)
  - `PUT /api/v1/me` — Update profile (firstName, lastName, phone) with Zod validation
  - `PUT /api/v1/me/password` — Change password (verify currentPassword, hash newPassword with bcrypt)
  - `DELETE /api/v1/me` — Soft delete account (set status = DELETED, clear personal data)
- [ ] Test all profile endpoints with authenticated requests

---

## **PHASE 2: PROPERTY, SEARCH & PUBLIC APIs** (Week 2)

### Task 2.1: Location & Developer Public APIs

- [ ] Create `src/services/property.service.ts` (will be expanded in Task 2.2)
- [ ] Create controllers and routes for public endpoints
- [ ] Implement location endpoints:
  - `GET /api/v1/locations` — Return all locations (city, cityAr, district, districtAr, lat, lng)
  - Cache response in Redis key `locations:all` with 60-minute TTL
- [ ] Implement developer endpoints:
  - `GET /api/v1/developers` — Return all developers (name, nameAr, logoUrl, description, descriptionAr, property count)
  - `GET /api/v1/developers/:id` — Return single developer with their published properties
  - Cache developer list in Redis key `developers:all` with 60-minute TTL
- [ ] Implement content page endpoint:
  - `GET /api/v1/pages/:slug` — Return content page by slug (about, faq, terms, privacy)
  - Only return pages where `isPublished: true`
- [ ] Test all public endpoints — no auth required, verify caching works

### Task 2.2: Property Listing & Detail APIs

- [ ] Expand `src/services/property.service.ts` with listing and detail logic
- [ ] Create `src/controllers/property.controller.ts`
- [ ] Create `src/routes/property.routes.ts`
- [ ] Create Zod schema `propertyQuerySchema` in `src/schemas/property.schema.ts`:
  ```typescript
  // Query params: page, limit, sort, type, city, district, minPrice, maxPrice,
  //               bedrooms, bathrooms, minArea, maxArea, developerId, status
  // All numeric params coerced from string via z.coerce.number()
  ```
- [ ] Implement property listing endpoint:
  - `GET /api/v1/properties` — List published properties with pagination and filters:
    - Filter by: type, city, district, developer, minPrice, maxPrice, bedrooms, bathrooms, minArea, maxArea
    - Sort by: newest (default), price-asc, price-desc, area-desc
    - Pagination: page (default 1), limit (default 12, max 50)
    - Include: developer (name, logoUrl), location (city, district), first image, unit count, min/max price from units
    - Only return `status: PUBLISHED` properties
  - Return: `{ success: true, data: Property[], meta: { page, limit, total, totalPages } }`
- [ ] Implement property detail endpoint:
  - `GET /api/v1/properties/:slug` — Return full property by slug:
    - Include: all images (ordered), all units (with availability badges), developer, location
    - Cache in Redis key `property:{slug}` with 2-minute TTL
  - Return 404 if not found or not PUBLISHED
- [ ] Test listing with various filter combinations
- [ ] Test pagination edge cases (page beyond total, limit 0)
- [ ] Test property detail and verify cache invalidation

### Task 2.3: Full-Text Search API

- [ ] Implement search endpoint:
  - `GET /api/v1/search?q=...` — Full-text search across properties:
    - Use `Prisma.$queryRaw` with PostgreSQL `tsvector` + `tsquery`
    - Search over: title, titleAr, description, descriptionAr, location city/district
    - Combine with standard filters (type, city, price range, etc.)
    - Order by relevance score (ts_rank)
  - Cache search results in Redis key `search:{md5(params)}` with 3-minute TTL
- [ ] Create the search query using `Prisma.sql` template literals (prevent SQL injection):
  ```typescript
  // Example pattern:
  const results = await prisma.$queryRaw(Prisma.sql`
    SELECT p.id, ts_rank(
      to_tsvector('arabic', p."titleAr" || ' ' || p."descriptionAr") ||
      to_tsvector('english', p.title || ' ' || p.description),
      plainto_tsquery(${query})
    ) AS rank
    FROM "Property" p
    WHERE ... AND status = 'PUBLISHED'
    ORDER BY rank DESC
    LIMIT ${limit} OFFSET ${offset}
  `);
  ```
- [ ] Fetch full property objects from IDs returned by raw query
- [ ] Test search with Arabic and English queries
- [ ] Test search with combined filters
- [ ] Test cache hit/miss behaviour

### Task 2.4: Favorites API

- [ ] Create `src/services/favorite.service.ts`
- [ ] Create `src/controllers/favorite.controller.ts`
- [ ] Create `src/routes/favorite.routes.ts`
- [ ] Implement favorites endpoints (all require `authenticate` middleware):
  - `GET /api/v1/favorites` — List user's saved properties (with property details, images, developer)
  - `POST /api/v1/favorites` — Add property to favorites `{ propertyId }`:
    - Validate property exists and is PUBLISHED
    - Use `@@unique([userId, propertyId])` — return 409 if already favorited
  - `DELETE /api/v1/favorites/:propertyId` — Remove property from favorites
    - Use `prisma.favorite.deleteMany({ where: { userId, propertyId } })`
- [ ] Test toggle behaviour (add, add again → 409, remove, remove again → 404)

---

## **PHASE 3: BOOKING SYSTEM & NOTIFICATIONS** (Week 3)

### Task 3.1: Booking Creation with Transaction Safety (Critical Flow)

- [ ] Create Zod schemas in `src/schemas/booking.schema.ts`:
  ```typescript
  createBookingSchema; // { unitId: string (uuid), notes?: string }
  updateBookingStatusSchema; // { status: BookingStatus, adminNotes?: string }
  ```
- [ ] Create `src/utils/generate-booking-ref.ts`:
  ```typescript
  // Format: DYR-YYYYMMDD-XXXX
  // Example: DYR-20260323-K7M2
  // XXXX = 4 random alphanumeric characters (uppercase)
  ```
- [ ] Create `src/services/booking.service.ts`
- [ ] Create `src/controllers/booking.controller.ts`
- [ ] Create `src/routes/booking.routes.ts`
- [ ] Implement booking creation with Prisma interactive transaction:

  **`POST /api/v1/bookings`** (requires `authenticate` + `validate(createBookingSchema)`)

  ```
  Step 1: Begin prisma.$transaction(async (tx) => { ... })
  Step 2: tx.unit.findUnique({ where: { id: unitId } })
  Step 3: Check unit.availability === 'AVAILABLE'
          → If NOT available: throw ConflictError('UNIT_UNAVAILABLE')
  Step 4: tx.unit.update({ where: { id: unitId }, data: { availability: 'RESERVED' } })
  Step 5: Generate booking reference via generateBookingRef()
  Step 6: tx.booking.create({
            data: {
              referenceNumber, status: 'PENDING',
              userId, propertyId: unit.propertyId, unitId, notes
            }
          })
  Step 7: Return booking
  })
  Step 8: (Outside transaction) Send notification — booking created
  Step 9: Return 201 with booking data including referenceNumber
  ```

- [ ] Handle race condition: if two users book the same unit simultaneously, the Prisma transaction ensures only one succeeds — the second receives 409 Conflict
- [ ] Validate the unit belongs to a PUBLISHED property
- [ ] Validate the user's email is verified before allowing booking
- [ ] Test booking creation:
  - Success → unit becomes RESERVED, booking status is PENDING
  - Unit already RESERVED/SOLD → 409 Conflict
  - Invalid unitId → 404
  - Unauthenticated → 401

### Task 3.2: Booking Management (Customer Side)

- [ ] Implement customer booking endpoints (all require `authenticate`):
  - `GET /api/v1/bookings` — List user's bookings (paginated, filterable by status):
    - Include: property (title, titleAr, slug, first image), unit (unitIdentifier, type, price), booking status/dates
    - Filter by status: ALL / PENDING / CONFIRMED / CANCELLED / COMPLETED
    - Sort by: newest first (default)
  - `GET /api/v1/bookings/:id` — Get booking detail:
    - Ensure booking belongs to the authenticated user (`userId === req.user.userId`)
    - Include: full property details, unit details, all related images
    - Return 404 if not found or not owned by user
  - `DELETE /api/v1/bookings/:id` — Cancel a PENDING booking:
    - Verify booking belongs to user
    - Verify status is PENDING (only pending can be cancelled by customer)
    - Update booking status to CANCELLED
    - Set unit availability back to AVAILABLE
    - Create notification (BOOKING_CANCELLED)
    - Send cancellation email
    - Return 403 if booking is not PENDING
- [ ] Test cancellation:
  - Cancel PENDING booking → success, unit becomes AVAILABLE
  - Cancel CONFIRMED booking → 403 Forbidden
  - Cancel other user's booking → 404

### Task 3.3: Notification System

- [ ] Create `src/services/notification.service.ts`
- [ ] Create `src/controllers/notification.controller.ts`
- [ ] Create `src/routes/notification.routes.ts`
- [ ] Implement notification creation helpers (called from booking/admin services):
  - `createBookingNotification(userId, type, bookingRef, propertyTitle)`:
    - Creates a Notification record with bilingual title/message
    - Type: BOOKING_CREATED / BOOKING_CONFIRMED / BOOKING_CANCELLED
    - Title example EN: "Booking Confirmed" / AR: "تم تأكيد الحجز"
    - Message example EN: "Your booking DYR-20260323-K7M2 for Sunset Towers has been confirmed."
    - Message AR: "تم تأكيد حجزك DYR-20260323-K7M2 لبرج الغروب."
- [ ] Implement notification endpoints (all require `authenticate`):
  - `GET /api/v1/notifications` — List user's notifications (paginated, unread first):
    - Sort: unread first, then by createdAt descending
    - Include unreadCount in meta
  - `PUT /api/v1/notifications/:id/read` — Mark single notification as read
  - `PUT /api/v1/notifications/read-all` — Mark all user's notifications as read
- [ ] Implement email notifications (extend `email.service.ts`):
  - `sendBookingCreatedEmail(to, bookingRef, propertyTitle, unitIdentifier)`
  - `sendBookingConfirmedEmail(to, bookingRef, propertyTitle)`
  - `sendBookingCancelledEmail(to, bookingRef, propertyTitle)`
  - All emails: bilingual AR/EN, simple HTML template with DEYAR Blue (#1A3C6E) header
- [ ] Test: create booking → notification created + email sent
- [ ] Test: cancel booking → notification created + email sent
- [ ] Test: notification list, mark-read, mark-all-read

---

## **PHASE 4: ADMIN DASHBOARD APIs** (Week 4)

### Task 4.1: Admin Authentication & Middleware

- [ ] Ensure all admin routes use both `authenticate` + `authorize('ADMIN', 'SUPER_ADMIN')` middleware
- [ ] Mount all admin routes under `/api/v1/admin/`
- [ ] Create `src/services/audit-log.service.ts`:
  ```typescript
  // Log all admin mutations to AuditLog table
  async function logAction(params: {
    userId: string;
    action: string; // e.g., 'PROPERTY_CREATED', 'BOOKING_STATUS_CHANGED'
    entityType: string; // e.g., 'Property', 'Booking', 'User'
    entityId: string;
    details?: object; // e.g., { oldStatus: 'PENDING', newStatus: 'CONFIRMED' }
    ipAddress?: string;
  }): Promise<void>;
  ```
- [ ] Integrate audit logging into every admin mutation endpoint

### Task 4.2: Admin — User Management

- [ ] Create `src/controllers/admin/admin-user.controller.ts`
- [ ] Create `src/routes/admin/admin-user.routes.ts`
- [ ] Implement user management endpoints:
  - `GET /api/v1/admin/users` — List all users with search, filter, and pagination:
    - Search by: firstName, lastName, email
    - Filter by: role, status
    - Pagination: page, limit
    - Return: user list (exclude passwordHash)
  - `GET /api/v1/admin/users/:id` — Get user detail with booking count, favorite count
  - `PATCH /api/v1/admin/users/:id/status` — Update user status:
    - Allowed transitions: ACTIVE ↔ SUSPENDED, ACTIVE → DELETED
    - Create audit log entry
    - If SUSPENDED: send "Account Suspended" email notification
    - Cannot suspend/delete SUPER_ADMIN accounts (unless requester is also SUPER_ADMIN)
- [ ] Test RBAC: CUSTOMER accessing admin routes → 403
- [ ] Test user suspension → verify user can no longer login

### Task 4.3: Admin — Property & Unit Management (Full CRUD)

- [ ] Create `src/controllers/admin/admin-property.controller.ts`
- [ ] Create `src/routes/admin/admin-property.routes.ts`
- [ ] Create Zod schemas in `src/schemas/property.schema.ts`:
  ```typescript
  createPropertySchema; // { title, titleAr, description, descriptionAr, type, developerId, locationId, amenities?, isFeatured? }
  updatePropertySchema; // Partial version of create + status field
  createUnitSchema; // { unitIdentifier, type, price, areaSqm, bedrooms?, bathrooms?, floor?, floorPlanUrl?, paymentPlan? }
  updateUnitSchema; // Partial version of createUnit + availability
  ```
- [ ] Implement property CRUD endpoints:
  - `GET /api/v1/admin/properties` — List ALL properties (including DRAFT, ARCHIVED) with pagination, search, filter by status/type/developer
  - `POST /api/v1/admin/properties` — Create property:
    - Auto-generate slug from title (kebab-case, ensure unique by appending suffix if needed)
    - Default status: DRAFT
    - Audit log: PROPERTY_CREATED
  - `GET /api/v1/admin/properties/:id` — Get property with all units, images, developer, location
  - `PUT /api/v1/admin/properties/:id` — Update property:
    - Validate status transitions: DRAFT → PUBLISHED, PUBLISHED → ARCHIVED, ARCHIVED → DRAFT
    - On status change to PUBLISHED: invalidate Redis cache `properties:featured`, `property:{slug}`
    - Audit log: PROPERTY_UPDATED (include changed fields)
  - `DELETE /api/v1/admin/properties/:id` — Soft delete (set status to ARCHIVED):
    - Cannot delete if property has PENDING/CONFIRMED bookings
    - Audit log: PROPERTY_ARCHIVED
- [ ] Implement unit CRUD endpoints:
  - `GET /api/v1/admin/properties/:id/units` — List units for a property
  - `POST /api/v1/admin/properties/:id/units` — Add unit to property:
    - Validate propertyId exists
    - Default availability: AVAILABLE
  - `PUT /api/v1/admin/units/:id` — Update unit (price, area, bedrooms, availability, etc.)
  - `DELETE /api/v1/admin/units/:id` — Delete unit:
    - Cannot delete if unit has PENDING/CONFIRMED bookings
    - Cascade deletes unit images
- [ ] Implement image management endpoints:
  - `POST /api/v1/admin/properties/:id/images` — Upload property image(s):
    - Accept multipart/form-data via Multer (max 5MB per image, max 20 images per property)
    - For MVP: store images locally in `uploads/` folder (S3 pipeline in Phase 5)
    - Create PropertyImage record with URL, order, and optional LQIP
  - `DELETE /api/v1/admin/properties/:id/images/:imageId` — Delete property image
  - `PUT /api/v1/admin/properties/:id/images/reorder` — Update image order `{ imageIds: string[] }`
- [ ] Invalidate Redis cache on all property/unit mutations:
  - Delete `property:{slug}` on property update
  - Delete `properties:featured` on featured flag change
  - Delete `search:*` pattern on property publish/archive
- [ ] Test full property lifecycle: Create (DRAFT) → add images → add units → Publish → Archive
- [ ] Test unit management: add, update price, update availability, delete
- [ ] Test image upload, reorder, delete

### Task 4.4: Admin — Booking Management

- [ ] Create `src/controllers/admin/admin-booking.controller.ts`
- [ ] Create `src/routes/admin/admin-booking.routes.ts`
- [ ] Implement booking management endpoints:
  - `GET /api/v1/admin/bookings` — List ALL bookings with filters:
    - Filter by: status, userId, propertyId, dateRange
    - Search by: referenceNumber, user name, property title
    - Pagination: page, limit
    - Include: user (firstName, lastName, email), property (title), unit (unitIdentifier, price)
  - `GET /api/v1/admin/bookings/:id` — Get full booking detail with all relations
  - `PUT /api/v1/admin/bookings/:id/status` — Update booking status + admin notes:
    - Allowed transitions:
      - PENDING → CONFIRMED (admin confirms reservation)
      - PENDING → CANCELLED (admin rejects/cancels)
      - CONFIRMED → COMPLETED (admin marks deal as done)
      - CONFIRMED → CANCELLED (admin cancels confirmed booking)
    - On CANCELLED: set unit availability back to AVAILABLE
    - On status change: create Notification for customer
    - On status change: send email notification to customer
    - Audit log: BOOKING_STATUS_CHANGED with `{ oldStatus, newStatus, adminNotes }`
    - Validate: cannot change COMPLETED or CANCELLED bookings
- [ ] Test status transitions:
  - PENDING → CONFIRMED → COMPLETED ✓
  - PENDING → CANCELLED ✓ (unit becomes AVAILABLE)
  - CONFIRMED → CANCELLED ✓ (unit becomes AVAILABLE)
  - COMPLETED → anything ✗ (400 Bad Request)
  - CANCELLED → anything ✗ (400 Bad Request)

### Task 4.5: Admin — Developer Management

- [ ] Create `src/controllers/admin/admin-developer.controller.ts`
- [ ] Create `src/routes/admin/admin-developer.routes.ts`
- [ ] Create Zod schemas in `src/schemas/developer.schema.ts`:
  ```typescript
  createDeveloperSchema; // { name, nameAr, description?, descriptionAr?, logoUrl?, contactInfo? }
  updateDeveloperSchema; // Partial version
  ```
- [ ] Implement developer CRUD endpoints:
  - `GET /api/v1/admin/developers` — List all developers with property count
  - `POST /api/v1/admin/developers` — Create developer (bilingual name/description)
  - `PUT /api/v1/admin/developers/:id` — Update developer
  - `DELETE /api/v1/admin/developers/:id` — Delete developer:
    - Cannot delete if developer has properties (Prisma `onDelete: Restrict` will block)
    - Return 409 Conflict with message
  - Audit log for all mutations
- [ ] Invalidate Redis `developers:all` cache on mutations
- [ ] Test CRUD and cascade protection

### Task 4.6: Admin — Content Page Management

- [ ] Create `src/controllers/admin/admin-page.controller.ts`
- [ ] Create `src/routes/admin/admin-page.routes.ts`
- [ ] Create Zod schemas in `src/schemas/page.schema.ts`:
  ```typescript
  createPageSchema; // { slug, title, titleAr, content, contentAr, isPublished? }
  updatePageSchema; // Partial version (slug is immutable after creation)
  ```
- [ ] Implement content page endpoints:
  - `GET /api/v1/admin/pages` — List all content pages (including unpublished)
  - `POST /api/v1/admin/pages` — Create content page (ensure unique slug)
  - `PUT /api/v1/admin/pages/:id` — Update content page (title, content, publish status)
  - Audit log for all mutations
- [ ] Test CRUD, verify public endpoint only shows `isPublished: true`

### Task 4.7: Admin — Analytics APIs

- [ ] Create `src/controllers/admin/admin-analytics.controller.ts`
- [ ] Create `src/routes/admin/admin-analytics.routes.ts`
- [ ] Implement analytics endpoints:
  - `GET /api/v1/admin/analytics/summary` — KPI totals:
    ```json
    {
      "totalUsers": 1234,
      "activeListings": 87,
      "pendingBookings": 23,
      "totalBookings": 456,
      "userGrowth": "+12%",
      "bookingGrowth": "+8%"
    }
    ```

    - Calculate growth % by comparing current month vs previous month
  - `GET /api/v1/admin/analytics/bookings?period=30|60|90` — Booking trend data:
    - Return daily booking counts for the given period
    - Format: `[{ date: '2026-03-01', count: 5, confirmed: 3, cancelled: 1, pending: 1 }]`
  - `GET /api/v1/admin/analytics/properties` — Popular properties:
    - Top 10 properties by booking count
    - Format: `[{ propertyId, title, bookingCount, viewCount }]`
  - `GET /api/v1/admin/analytics/users?period=30|60|90` — User growth data:
    - Daily new user registrations for the given period
    - Format: `[{ date: '2026-03-01', newUsers: 12, totalUsers: 1234 }]`
- [ ] Use Prisma `groupBy` and `count` for aggregations
- [ ] Test analytics with seed data — verify calculations are correct

---

## **PHASE 5: IMAGE PIPELINE, CACHING & PRODUCTION HARDENING** (Week 5 / Post-MVP)

**Note:** These tasks harden the MVP for production. Implement after Phases 1–4 are stable and tested.

### Task 5.1: S3 Image Upload Pipeline

- [ ] Set up AWS S3 bucket (or MinIO for local development)
- [ ] Install AWS SDK: `npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner`
- [ ] Create `src/services/image.service.ts`:
  - Accept file buffer from Multer
  - Process with Sharp:
    - Resize to max 1920px width (maintain aspect ratio)
    - Convert to WebP format (quality: 80)
    - Generate LQIP thumbnail (20px wide, blur, base64)
  - Upload original WebP + LQIP to S3
  - Construct CDN URL: `${CDN_BASE_URL}/properties/${propertyId}/${filename}.webp`
  - Return `{ url, lqip }` for database storage
- [ ] Migrate existing image endpoints to use S3 instead of local storage
- [ ] Implement image deletion from S3 when PropertyImage/UnitImage records are deleted
- [ ] Set S3 bucket policy for public read on media files
- [ ] Test: upload → S3 → CDN URL accessible → Sharp processed correctly

### Task 5.2: Redis Caching Strategy (Full Implementation)

- [ ] Create `src/services/cache.service.ts`:
  ```typescript
  class CacheService {
    async get<T>(key: string): Promise<T | null>;
    async set(key: string, value: unknown, ttlSeconds: number): Promise<void>;
    async del(key: string): Promise<void>;
    async delPattern(pattern: string): Promise<void>; // e.g., 'search:*'
  }
  ```
- [ ] Implement full Redis cache key inventory:

  | Key Pattern            | TTL      | Invalidation Trigger                          |
  | ---------------------- | -------- | --------------------------------------------- |
  | `properties:featured`  | 5 min    | Admin publishes/unpublishes/features property |
  | `property:{slug}`      | 2 min    | Admin updates property                        |
  | `locations:all`        | 60 min   | Admin creates/updates location                |
  | `developers:all`       | 60 min   | Admin creates/updates/deletes developer       |
  | `search:{md5(params)}` | 3 min    | Admin publishes/archives property             |
  | `refresh:{userId}`     | 7 days   | User logs out, token refresh                  |
  | `ratelimit:{ip}`       | 1 min    | Auto-expires                                  |
  | `pwreset:{token}`      | 1 hour   | Password reset completed                      |
  | `emailverify:{token}`  | 24 hours | Email verified                                |

- [ ] Add cache-aside pattern to all read endpoints:
  ```typescript
  // 1. Check cache
  // 2. If HIT → return cached
  // 3. If MISS → query DB → store in cache → return
  ```
- [ ] Add cache invalidation to all admin write endpoints
- [ ] Implement graceful degradation: if Redis is unavailable, skip cache and query DB directly
- [ ] Test cache hit/miss, invalidation, and fallback behaviour

### Task 5.3: Email Templates (Production Quality)

- [ ] Create bilingual HTML email templates (AR/EN) with DEYAR branding:
  - **booking-created** — "Your booking DYR-XXXX has been submitted"
  - **booking-confirmed** — "Great news! Your booking DYR-XXXX is confirmed"
  - **booking-cancelled** — "Your booking DYR-XXXX has been cancelled"
  - **email-verification** — "Verify your DEYAR account"
  - **password-reset** — "Reset your DEYAR password"
  - **account-suspended** — "Your DEYAR account has been suspended"
- [ ] Template design:
  - DEYAR Blue (#1A3C6E) header with logo
  - RTL layout for Arabic templates
  - Responsive HTML (works in Gmail, Outlook, Apple Mail)
  - Plain text fallback for all templates
- [ ] Use template engine (Handlebars or MJML) for dynamic content injection
- [ ] Test email delivery in all major email clients

### Task 5.4: Seed Data Enhancement

- [ ] Expand seed file with realistic Egyptian real estate data:
  - 5 developers (Orascom, Palm Hills, SODIC, Emaar Misr, Mountain View)
  - 10 locations across Cairo, Alexandria, Giza (New Cairo, Sheikh Zayed, Maadi, Gleem, etc.)
  - 20 properties with realistic Arabic/English titles and descriptions
  - 50+ units with varied types, prices (EGP), and availability
  - Sample bookings in various statuses
  - Sample notifications for test users
  - 3 test users: 1 SUPER_ADMIN, 1 ADMIN, 1 CUSTOMER
- [ ] Test: `npx prisma migrate reset` + `npx prisma db seed` → full working dataset

### Task 5.5: Error Handling & Validation Hardening

- [ ] Review all endpoints for consistent error responses
- [ ] Ensure all query params are validated with Zod (no unvalidated `req.query` access)
- [ ] Add request ID (UUID) to every request via middleware for log correlation
- [ ] Add Sentry integration for error tracking:
  ```typescript
  import * as Sentry from "@sentry/node";
  Sentry.init({ dsn: process.env.SENTRY_DSN });
  // Add Sentry.Handlers.requestHandler() and errorHandler() to Express
  ```
- [ ] Ensure no sensitive data (passwords, tokens) appears in error responses or logs
- [ ] Test: trigger every error type and verify response format is consistent

### Task 5.6: Testing Suite

- [ ] Set up Jest + Supertest for integration testing:
  ```bash
  npm install -D jest @types/jest ts-jest supertest @types/supertest
  ```
- [ ] Configure `jest.config.ts` with TypeScript support
- [ ] Create test database: `TEST_DATABASE_URL` pointing to separate DB
- [ ] Write integration tests for critical paths:
  - Auth flow: register → verify → login → refresh → logout
  - Booking flow: create booking → verify unit RESERVED → cancel → verify unit AVAILABLE
  - Booking conflict: two simultaneous bookings on same unit → one succeeds, one gets 409
  - RBAC: customer cannot access admin routes → 403
  - Admin booking status: PENDING → CONFIRMED → COMPLETED lifecycle
  - Property CRUD: create DRAFT → publish → search finds it → archive → search doesn't find it
- [ ] Target: 80%+ coverage on service layer
- [ ] Add test script: `"test": "jest --coverage"`
- [ ] Test: `npm test` passes all tests

---

## **API ENDPOINT SUMMARY**

### Auth Endpoints (No Auth / Public)

| Method | Path                           | Description                              |
| ------ | ------------------------------ | ---------------------------------------- |
| POST   | `/api/v1/auth/register`        | Create account + send verification email |
| POST   | `/api/v1/auth/login`           | Login → access token + refresh cookie    |
| POST   | `/api/v1/auth/refresh`         | Rotate refresh token                     |
| POST   | `/api/v1/auth/logout`          | Clear refresh cookie + Redis entry       |
| POST   | `/api/v1/auth/verify-email`    | Verify email from token                  |
| POST   | `/api/v1/auth/forgot-password` | Send reset link                          |
| POST   | `/api/v1/auth/reset-password`  | Set new password from token              |

### Public Endpoints (No Auth)

| Method | Path                       | Description                    |
| ------ | -------------------------- | ------------------------------ |
| GET    | `/api/v1/health`           | Health check                   |
| GET    | `/api/v1/properties`       | List/filter/search properties  |
| GET    | `/api/v1/properties/:slug` | Property detail with units     |
| GET    | `/api/v1/search?q=...`     | Full-text search               |
| GET    | `/api/v1/developers`       | Developer directory            |
| GET    | `/api/v1/developers/:id`   | Developer profile + properties |
| GET    | `/api/v1/locations`        | Available locations            |
| GET    | `/api/v1/pages/:slug`      | Content page by slug           |

### Customer Endpoints (Requires Auth)

| Method | Path                             | Description                         |
| ------ | -------------------------------- | ----------------------------------- |
| GET    | `/api/v1/me`                     | Current user profile                |
| PUT    | `/api/v1/me`                     | Update profile (name, phone)        |
| PUT    | `/api/v1/me/password`            | Change password                     |
| DELETE | `/api/v1/me`                     | Soft delete account                 |
| GET    | `/api/v1/bookings`               | My bookings (paginated, filterable) |
| POST   | `/api/v1/bookings`               | Create booking (transactional)      |
| GET    | `/api/v1/bookings/:id`           | Booking detail                      |
| DELETE | `/api/v1/bookings/:id`           | Cancel booking (PENDING only)       |
| GET    | `/api/v1/favorites`              | My saved properties                 |
| POST   | `/api/v1/favorites`              | Add to favorites                    |
| DELETE | `/api/v1/favorites/:propertyId`  | Remove favorite                     |
| GET    | `/api/v1/notifications`          | Notification list                   |
| PUT    | `/api/v1/notifications/:id/read` | Mark notification as read           |
| PUT    | `/api/v1/notifications/read-all` | Mark all as read                    |

### Admin Endpoints (Requires ADMIN or SUPER_ADMIN)

| Method | Path                                           | Description                          |
| ------ | ---------------------------------------------- | ------------------------------------ |
| GET    | `/api/v1/admin/users`                          | User list (search, filter, paginate) |
| GET    | `/api/v1/admin/users/:id`                      | User detail                          |
| PATCH  | `/api/v1/admin/users/:id/status`               | Suspend / activate / delete user     |
| GET    | `/api/v1/admin/properties`                     | All properties (including DRAFT)     |
| POST   | `/api/v1/admin/properties`                     | Create property                      |
| GET    | `/api/v1/admin/properties/:id`                 | Property detail (admin view)         |
| PUT    | `/api/v1/admin/properties/:id`                 | Update property                      |
| DELETE | `/api/v1/admin/properties/:id`                 | Archive property                     |
| POST   | `/api/v1/admin/properties/:id/images`          | Upload property image(s)             |
| DELETE | `/api/v1/admin/properties/:id/images/:imageId` | Delete property image                |
| PUT    | `/api/v1/admin/properties/:id/images/reorder`  | Reorder images                       |
| GET    | `/api/v1/admin/properties/:id/units`           | List units for property              |
| POST   | `/api/v1/admin/properties/:id/units`           | Add unit                             |
| PUT    | `/api/v1/admin/units/:id`                      | Update unit                          |
| DELETE | `/api/v1/admin/units/:id`                      | Delete unit                          |
| GET    | `/api/v1/admin/bookings`                       | All bookings (filter by status)      |
| GET    | `/api/v1/admin/bookings/:id`                   | Booking detail                       |
| PUT    | `/api/v1/admin/bookings/:id/status`            | Update booking status + admin notes  |
| GET    | `/api/v1/admin/developers`                     | Developer list                       |
| POST   | `/api/v1/admin/developers`                     | Create developer                     |
| PUT    | `/api/v1/admin/developers/:id`                 | Update developer                     |
| DELETE | `/api/v1/admin/developers/:id`                 | Delete developer                     |
| GET    | `/api/v1/admin/pages`                          | Content pages list                   |
| POST   | `/api/v1/admin/pages`                          | Create content page                  |
| PUT    | `/api/v1/admin/pages/:id`                      | Update content page                  |
| GET    | `/api/v1/admin/analytics/summary`              | KPI totals                           |
| GET    | `/api/v1/admin/analytics/bookings`             | Booking trend data                   |
| GET    | `/api/v1/admin/analytics/properties`           | Popular properties data              |
| GET    | `/api/v1/admin/analytics/users`                | User growth data                     |

---

## **IMPORTANT NOTES FOR THE DEVELOPER**

1. **Pattern to follow for every endpoint:**

   ```
   Route → validate(zodSchema) → authenticate → authorize (if admin) → Controller → Service → Prisma → Response
   ```

2. **Never use raw SQL** except for full-text search via `Prisma.$queryRaw` with `Prisma.sql` template literals (prevents SQL injection).

3. **All responses** must use the standard format:

   ```json
   { "success": true, "data": {}, "meta": { "page": 1, "limit": 12, "total": 100, "totalPages": 9 } }
   { "success": false, "error": { "code": "RESOURCE_NOT_FOUND", "message": "Property not found" } }
   ```

4. **Bilingual fields:** Every user-facing text stored in the DB has dual fields (e.g., `title` + `titleAr`, `content` + `contentAr`). Always populate both in seeds and admin forms.

5. **Passwords:** Always hash with bcrypt, salt rounds = 12. Never store or log plain-text passwords.

6. **JWT tokens:** Access token in response body (frontend stores in memory), refresh token in httpOnly Secure SameSite=Strict cookie only.

7. **Booking safety:** Always use `prisma.$transaction()` for booking creation to prevent double-booking race conditions.

8. **Redis:** If Redis is down, the app must still work — skip caching and query the database directly. Never let a Redis failure crash the server.

9. **Audit logging:** Every admin mutation (create, update, delete, status change) must be logged to the AuditLog table with the admin's userId, the action, entity details, and IP address.

10. **Environment:** Never commit `.env` to Git. Always commit `.env.example` with placeholder values.
