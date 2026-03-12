# Technical Requirements Document (TRD)

## Project Title

**DEYAR — Building Real Value**

## Document Version

Version: 1.0  
Date: March 11, 2026  
Based on: DEYAR BRD v1.0

---

# 1. Introduction

This Technical Requirements Document (TRD) translates the Business Requirements Document (BRD) for the DEYAR real estate brokerage platform into detailed technical specifications. It covers system architecture, technology stack, database design, API contracts, frontend specifications, security, DevOps, and quality assurance requirements.

---

# 2. System Architecture Overview

## 2.1 High-Level Architecture

The platform follows a **three-tier architecture**:

```
┌─────────────────────────────────────────────────────────┐
│                      Client Tier                        │
│  ┌──────────────────┐    ┌───────────────────────────┐  │
│  │  Customer Website │    │  Admin Dashboard (SPA)    │  │
│  │  (Next.js / SSR)  │    │  (React + Material UI)    │  │
│  └────────┬─────────┘    └────────────┬──────────────┘  │
├───────────┼────────────────────────────┼────────────────┤
│           │        API Tier            │                 │
│           ▼                            ▼                 │
│  ┌──────────────────────────────────────────────────┐   │
│  │        REST API Gateway (Node.js + Express)      │   │
│  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌──────────┐  │   │
│  │  │  Auth  │ │Property│ │Booking │ │  Admin   │  │   │
│  │  │Service │ │Service │ │Service │ │ Service  │  │   │
│  │  └────────┘ └────────┘ └────────┘ └──────────┘  │   │
│  └──────────────────────┬───────────────────────────┘   │
├─────────────────────────┼───────────────────────────────┤
│                   Data Tier            │                 │
│  ┌──────────────┐  ┌──────────┐  ┌────┴────────┐       │
│  │  PostgreSQL   │  │  Redis   │  │ File Storage│       │
│  │  (Primary DB) │  │ (Cache)  │  │ (S3 / CDN)  │       │
│  └──────────────┘  └──────────┘  └─────────────┘       │
└─────────────────────────────────────────────────────────┘
```

## 2.2 Architecture Principles

| Principle                  | Description                                                          |
| -------------------------- | -------------------------------------------------------------------- |
| **Separation of Concerns** | Distinct layers for presentation, business logic, and data access    |
| **Stateless API**          | All API endpoints are stateless; session data managed via JWT tokens |
| **Horizontal Scalability** | Backend services can be scaled independently behind a load balancer  |
| **Caching Strategy**       | Redis used for frequently accessed data (listings, search results)   |
| **CDN Delivery**           | Static assets and images delivered via CDN for low latency           |

---

# 3. Technology Stack

## 3.1 Frontend — Customer Website

| Component        | Technology                 | Version (Min) |
| ---------------- | -------------------------- | ------------- |
| Framework        | Next.js (App Router)       | 14.x          |
| Language         | TypeScript                 | 5.x           |
| Styling          | Tailwind CSS               | 3.x           |
| State Management | React Context + Zustand    | —             |
| HTTP Client      | Axios / Fetch API          | —             |
| Form Handling    | React Hook Form + Zod      | —             |
| Maps             | Leaflet or Google Maps SDK | —             |
| Image Handling   | Next.js Image Optimization | —             |
| i18n             | next-intl                  | —             |

## 3.2 Frontend — Admin Dashboard

| Component        | Technology                             | Version (Min) |
| ---------------- | -------------------------------------- | ------------- |
| Framework        | React (Vite)                           | 18.x          |
| Language         | TypeScript                             | 5.x           |
| UI Library       | Material UI (MUI)                      | 5.x           |
| Data Tables      | MUI DataGrid                           | —             |
| Charts           | Recharts or Chart.js                   | —             |
| State Management | React Query (TanStack Query) + Zustand | —             |
| HTTP Client      | Axios                                  | —             |
| Routing          | React Router                           | 6.x           |

## 3.3 Backend

| Component         | Technology                                   | Version (Min) |
| ----------------- | -------------------------------------------- | ------------- |
| Runtime           | Node.js                                      | 20.x LTS      |
| Framework         | Express.js                                   | 4.x           |
| Language          | TypeScript                                   | 5.x           |
| ORM               | Prisma                                       | 5.x           |
| Validation        | Zod                                          | 3.x           |
| Authentication    | JSON Web Tokens (jsonwebtoken)               | —             |
| Password Hashing  | bcrypt                                       | —             |
| Email Service     | Nodemailer + SMTP Provider                   | —             |
| File Upload       | Multer + S3 SDK                              | —             |
| Logging           | Winston                                      | —             |
| API Documentation | Swagger (swagger-jsdoc + swagger-ui-express) | —             |

## 3.4 Database & Storage

| Component        | Technology              | Purpose                                             |
| ---------------- | ----------------------- | --------------------------------------------------- |
| Primary Database | PostgreSQL              | 15.x+ — Relational data storage                     |
| Cache Layer      | Redis                   | 7.x+ — Session cache, search results, rate limiting |
| File Storage     | AWS S3 / MinIO          | Property images, floor plans, documents             |
| CDN              | CloudFront / Cloudflare | Static asset and image delivery                     |

## 3.5 DevOps & Infrastructure

| Component        | Technology                 |
| ---------------- | -------------------------- |
| Containerization | Docker + Docker Compose    |
| CI/CD            | GitHub Actions             |
| Hosting          | AWS (EC2 / ECS) or VPS     |
| Reverse Proxy    | Nginx                      |
| SSL              | Let's Encrypt / Certbot    |
| Monitoring       | PM2 + Prometheus + Grafana |
| Log Aggregation  | ELK Stack or Loki          |

---

# 4. Database Design

## 4.1 Entity-Relationship Overview

```
┌──────────┐     ┌──────────────┐     ┌──────────────┐
│  users   │────<│   bookings   │>────│  properties  │
└──────────┘     └──────────────┘     └──────┬───────┘
                                             │
                                      ┌──────┴───────┐
                                      │    units      │
                                      └──────┬───────┘
                                             │
                                      ┌──────┴───────┐
                                      │  unit_images  │
                                      └──────────────┘
```

## 4.2 Database Tables

### 4.2.1 `users`

| Column         | Type                                   | Constraints                   | Description             |
| -------------- | -------------------------------------- | ----------------------------- | ----------------------- |
| id             | UUID                                   | PK, DEFAULT gen_random_uuid() | Unique user identifier  |
| email          | VARCHAR(255)                           | UNIQUE, NOT NULL              | User email address      |
| password_hash  | VARCHAR(255)                           | NOT NULL                      | Bcrypt hashed password  |
| first_name     | VARCHAR(100)                           | NOT NULL                      | First name              |
| last_name      | VARCHAR(100)                           | NOT NULL                      | Last name               |
| phone          | VARCHAR(20)                            | NULLABLE                      | Phone number            |
| avatar_url     | TEXT                                   | NULLABLE                      | Profile image URL       |
| role           | ENUM('customer','admin','super_admin') | NOT NULL, DEFAULT 'customer'  | User role               |
| status         | ENUM('active','suspended','deleted')   | NOT NULL, DEFAULT 'active'    | Account status          |
| email_verified | BOOLEAN                                | DEFAULT FALSE                 | Email verification flag |
| last_login_at  | TIMESTAMP                              | NULLABLE                      | Last login timestamp    |
| created_at     | TIMESTAMP                              | DEFAULT NOW()                 | Record creation time    |
| updated_at     | TIMESTAMP                              | DEFAULT NOW()                 | Last update time        |

**Indexes:** `email` (unique), `role`, `status`

### 4.2.2 `developers`

| Column         | Type         | Constraints   | Description            |
| -------------- | ------------ | ------------- | ---------------------- |
| id             | UUID         | PK            | Developer identifier   |
| name           | VARCHAR(255) | NOT NULL      | Developer/company name |
| name_ar        | VARCHAR(255) | NULLABLE      | Arabic name            |
| logo_url       | TEXT         | NULLABLE      | Logo image URL         |
| description    | TEXT         | NULLABLE      | About the developer    |
| description_ar | TEXT         | NULLABLE      | Arabic description     |
| website        | VARCHAR(255) | NULLABLE      | Developer website      |
| contact_email  | VARCHAR(255) | NULLABLE      | Contact email          |
| contact_phone  | VARCHAR(20)  | NULLABLE      | Contact phone          |
| is_active      | BOOLEAN      | DEFAULT TRUE  | Visibility flag        |
| created_at     | TIMESTAMP    | DEFAULT NOW() | —                      |
| updated_at     | TIMESTAMP    | DEFAULT NOW() | —                      |

### 4.2.3 `locations`

| Column      | Type          | Constraints   | Description           |
| ----------- | ------------- | ------------- | --------------------- |
| id          | UUID          | PK            | Location identifier   |
| city        | VARCHAR(100)  | NOT NULL      | City name             |
| city_ar     | VARCHAR(100)  | NULLABLE      | Arabic city name      |
| district    | VARCHAR(100)  | NULLABLE      | District/neighborhood |
| district_ar | VARCHAR(100)  | NULLABLE      | Arabic district name  |
| region      | VARCHAR(100)  | NULLABLE      | Region/state          |
| latitude    | DECIMAL(10,8) | NULLABLE      | GPS latitude          |
| longitude   | DECIMAL(11,8) | NULLABLE      | GPS longitude         |
| created_at  | TIMESTAMP     | DEFAULT NOW() | —                     |

**Indexes:** `city`, `district`, composite `(city, district)`

### 4.2.4 `properties` (Projects / Compounds)

| Column          | Type                                     | Constraints               | Description             |
| --------------- | ---------------------------------------- | ------------------------- | ----------------------- |
| id              | UUID                                     | PK                        | Property identifier     |
| developer_id    | UUID                                     | FK → developers.id        | Owning developer        |
| location_id     | UUID                                     | FK → locations.id         | Property location       |
| title           | VARCHAR(255)                             | NOT NULL                  | Property title (EN)     |
| title_ar        | VARCHAR(255)                             | NULLABLE                  | Property title (AR)     |
| slug            | VARCHAR(255)                             | UNIQUE, NOT NULL          | URL-friendly identifier |
| description     | TEXT                                     | NULLABLE                  | Full description        |
| description_ar  | TEXT                                     | NULLABLE                  | Arabic description      |
| property_type   | ENUM('residential','commercial','mixed') | NOT NULL                  | Property classification |
| status          | ENUM('draft','published','archived')     | NOT NULL, DEFAULT 'draft' | Listing status          |
| min_price       | DECIMAL(15,2)                            | NULLABLE                  | Starting price range    |
| max_price       | DECIMAL(15,2)                            | NULLABLE                  | Maximum price range     |
| currency        | VARCHAR(3)                               | DEFAULT 'SAR'             | Price currency          |
| cover_image_url | TEXT                                     | NULLABLE                  | Main listing image      |
| is_featured     | BOOLEAN                                  | DEFAULT FALSE             | Featured listing flag   |
| amenities       | JSONB                                    | NULLABLE                  | List of amenities       |
| total_units     | INTEGER                                  | NULLABLE                  | Total units count       |
| available_units | INTEGER                                  | NULLABLE                  | Units still available   |
| created_at      | TIMESTAMP                                | DEFAULT NOW()             | —                       |
| updated_at      | TIMESTAMP                                | DEFAULT NOW()             | —                       |

**Indexes:** `slug` (unique), `developer_id`, `location_id`, `property_type`, `status`, `is_featured`

### 4.2.5 `units`

| Column         | Type                                                                                | Constraints                   | Description           |
| -------------- | ----------------------------------------------------------------------------------- | ----------------------------- | --------------------- |
| id             | UUID                                                                                | PK                            | Unit identifier       |
| property_id    | UUID                                                                                | FK → properties.id            | Parent property       |
| unit_number    | VARCHAR(50)                                                                         | NOT NULL                      | Unit identifier code  |
| unit_type      | ENUM('apartment','villa','office','shop','studio','duplex','penthouse','townhouse') | NOT NULL                      | Unit classification   |
| bedrooms       | INTEGER                                                                             | NULLABLE                      | Number of bedrooms    |
| bathrooms      | INTEGER                                                                             | NULLABLE                      | Number of bathrooms   |
| area_sqm       | DECIMAL(10,2)                                                                       | NULLABLE                      | Area in square meters |
| floor_number   | INTEGER                                                                             | NULLABLE                      | Floor number          |
| price          | DECIMAL(15,2)                                                                       | NOT NULL                      | Unit price            |
| currency       | VARCHAR(3)                                                                          | DEFAULT 'SAR'                 | Currency code         |
| availability   | ENUM('available','reserved','sold')                                                 | NOT NULL, DEFAULT 'available' | Current status        |
| description    | TEXT                                                                                | NULLABLE                      | Unit description      |
| description_ar | TEXT                                                                                | NULLABLE                      | Arabic description    |
| floor_plan_url | TEXT                                                                                | NULLABLE                      | Floor plan image URL  |
| payment_plan   | JSONB                                                                               | NULLABLE                      | Payment plan details  |
| created_at     | TIMESTAMP                                                                           | DEFAULT NOW()                 | —                     |
| updated_at     | TIMESTAMP                                                                           | DEFAULT NOW()                 | —                     |

**Indexes:** `property_id`, `unit_type`, `availability`, `price`, composite `(property_id, availability)`

### 4.2.6 `unit_images`

| Column     | Type         | Constraints                       | Description        |
| ---------- | ------------ | --------------------------------- | ------------------ |
| id         | UUID         | PK                                | Image identifier   |
| unit_id    | UUID         | FK → units.id (ON DELETE CASCADE) | Parent unit        |
| image_url  | TEXT         | NOT NULL                          | Image URL          |
| alt_text   | VARCHAR(255) | NULLABLE                          | Accessibility text |
| sort_order | INTEGER      | DEFAULT 0                         | Display order      |
| created_at | TIMESTAMP    | DEFAULT NOW()                     | —                  |

### 4.2.7 `property_images`

| Column      | Type         | Constraints                            | Description        |
| ----------- | ------------ | -------------------------------------- | ------------------ |
| id          | UUID         | PK                                     | Image identifier   |
| property_id | UUID         | FK → properties.id (ON DELETE CASCADE) | Parent property    |
| image_url   | TEXT         | NOT NULL                               | Image URL          |
| alt_text    | VARCHAR(255) | NULLABLE                               | Accessibility text |
| is_cover    | BOOLEAN      | DEFAULT FALSE                          | Cover image flag   |
| sort_order  | INTEGER      | DEFAULT 0                              | Display order      |
| created_at  | TIMESTAMP    | DEFAULT NOW()                          | —                  |

### 4.2.8 `bookings`

| Column              | Type                                                | Constraints                 | Description                                  |
| ------------------- | --------------------------------------------------- | --------------------------- | -------------------------------------------- |
| id                  | UUID                                                | PK                          | Booking identifier                           |
| booking_reference   | VARCHAR(20)                                         | UNIQUE, NOT NULL            | Human-readable ref (e.g., DYR-20260311-XXXX) |
| user_id             | UUID                                                | FK → users.id               | Customer who booked                          |
| unit_id             | UUID                                                | FK → units.id               | Booked unit                                  |
| property_id         | UUID                                                | FK → properties.id          | Parent property (denormalized)               |
| status              | ENUM('pending','confirmed','cancelled','completed') | NOT NULL, DEFAULT 'pending' | Booking status                               |
| customer_name       | VARCHAR(200)                                        | NOT NULL                    | Full name at booking time                    |
| customer_email      | VARCHAR(255)                                        | NOT NULL                    | Email at booking time                        |
| customer_phone      | VARCHAR(20)                                         | NOT NULL                    | Phone at booking time                        |
| notes               | TEXT                                                | NULLABLE                    | Customer notes                               |
| admin_notes         | TEXT                                                | NULLABLE                    | Internal admin notes                         |
| confirmed_at        | TIMESTAMP                                           | NULLABLE                    | Confirmation timestamp                       |
| cancelled_at        | TIMESTAMP                                           | NULLABLE                    | Cancellation timestamp                       |
| cancellation_reason | TEXT                                                | NULLABLE                    | Reason for cancellation                      |
| created_at          | TIMESTAMP                                           | DEFAULT NOW()               | —                                            |
| updated_at          | TIMESTAMP                                           | DEFAULT NOW()               | —                                            |

**Indexes:** `booking_reference` (unique), `user_id`, `unit_id`, `status`, `created_at`

### 4.2.9 `favorites`

| Column      | Type      | Constraints                            | Description       |
| ----------- | --------- | -------------------------------------- | ----------------- |
| id          | UUID      | PK                                     | Record identifier |
| user_id     | UUID      | FK → users.id (ON DELETE CASCADE)      | User              |
| property_id | UUID      | FK → properties.id (ON DELETE CASCADE) | Saved property    |
| created_at  | TIMESTAMP | DEFAULT NOW()                          | —                 |

**Constraints:** UNIQUE `(user_id, property_id)`

### 4.2.10 `notifications`

| Column     | Type                                 | Constraints   | Description             |
| ---------- | ------------------------------------ | ------------- | ----------------------- |
| id         | UUID                                 | PK            | Notification identifier |
| user_id    | UUID                                 | FK → users.id | Recipient               |
| title      | VARCHAR(255)                         | NOT NULL      | Notification title      |
| message    | TEXT                                 | NOT NULL      | Notification body       |
| type       | ENUM('booking','system','promotion') | NOT NULL      | Notification category   |
| is_read    | BOOLEAN                              | DEFAULT FALSE | Read status             |
| metadata   | JSONB                                | NULLABLE      | Additional context data |
| created_at | TIMESTAMP                            | DEFAULT NOW() | —                       |

**Indexes:** `user_id`, composite `(user_id, is_read)`

### 4.2.11 `content_pages`

| Column       | Type         | Constraints      | Description                 |
| ------------ | ------------ | ---------------- | --------------------------- |
| id           | UUID         | PK               | Page identifier             |
| slug         | VARCHAR(100) | UNIQUE, NOT NULL | URL slug (e.g., "about-us") |
| title        | VARCHAR(255) | NOT NULL         | Page title                  |
| title_ar     | VARCHAR(255) | NULLABLE         | Arabic title                |
| content      | TEXT         | NOT NULL         | HTML/Markdown content       |
| content_ar   | TEXT         | NULLABLE         | Arabic content              |
| is_published | BOOLEAN      | DEFAULT TRUE     | Visibility flag             |
| updated_by   | UUID         | FK → users.id    | Last editor                 |
| created_at   | TIMESTAMP    | DEFAULT NOW()    | —                           |
| updated_at   | TIMESTAMP    | DEFAULT NOW()    | —                           |

### 4.2.12 `audit_logs`

| Column      | Type         | Constraints   | Description           |
| ----------- | ------------ | ------------- | --------------------- |
| id          | UUID         | PK            | Log identifier        |
| user_id     | UUID         | FK → users.id | Actor                 |
| action      | VARCHAR(100) | NOT NULL      | Action performed      |
| entity_type | VARCHAR(50)  | NOT NULL      | Target entity type    |
| entity_id   | UUID         | NULLABLE      | Target entity ID      |
| details     | JSONB        | NULLABLE      | Change details / diff |
| ip_address  | INET         | NULLABLE      | Actor IP address      |
| created_at  | TIMESTAMP    | DEFAULT NOW() | —                     |

**Indexes:** `user_id`, `entity_type`, `created_at`

---

# 5. API Specification

## 5.1 API Conventions

| Aspect         | Standard                                                             |
| -------------- | -------------------------------------------------------------------- |
| Protocol       | HTTPS only                                                           |
| Format         | JSON (application/json)                                              |
| Authentication | Bearer token (JWT) in Authorization header                           |
| Versioning     | URL prefix: `/api/v1/`                                               |
| Pagination     | Cursor-based or offset: `?page=1&limit=20`                           |
| Sorting        | `?sort=price&order=asc`                                              |
| Filtering      | Query parameters: `?type=residential&minPrice=100000`                |
| Error Format   | `{ "success": false, "error": { "code": "...", "message": "..." } }` |
| Success Format | `{ "success": true, "data": {...}, "meta": {...} }`                  |

## 5.2 Authentication Endpoints

| Method | Endpoint                           | Description                   | Auth                        |
| ------ | ---------------------------------- | ----------------------------- | --------------------------- |
| POST   | `/api/v1/auth/register`            | Register new customer account | Public                      |
| POST   | `/api/v1/auth/login`               | Login and receive JWT tokens  | Public                      |
| POST   | `/api/v1/auth/logout`              | Invalidate refresh token      | Authenticated               |
| POST   | `/api/v1/auth/refresh-token`       | Refresh access token          | Public (with refresh token) |
| POST   | `/api/v1/auth/forgot-password`     | Send password reset email     | Public                      |
| POST   | `/api/v1/auth/reset-password`      | Reset password with token     | Public                      |
| GET    | `/api/v1/auth/verify-email/:token` | Verify email address          | Public                      |
| GET    | `/api/v1/auth/me`                  | Get current user profile      | Authenticated               |
| PUT    | `/api/v1/auth/me`                  | Update current user profile   | Authenticated               |
| PUT    | `/api/v1/auth/me/password`         | Change password               | Authenticated               |
| PUT    | `/api/v1/auth/me/avatar`           | Upload profile avatar         | Authenticated               |

## 5.3 Property Endpoints (Public)

| Method | Endpoint                       | Description                             | Auth   |
| ------ | ------------------------------ | --------------------------------------- | ------ |
| GET    | `/api/v1/properties`           | List properties (paginated, filterable) | Public |
| GET    | `/api/v1/properties/featured`  | Get featured properties                 | Public |
| GET    | `/api/v1/properties/:slug`     | Get property details by slug            | Public |
| GET    | `/api/v1/properties/:id/units` | List units for a property               | Public |
| GET    | `/api/v1/units/:id`            | Get unit details                        | Public |
| GET    | `/api/v1/developers`           | List developers                         | Public |
| GET    | `/api/v1/developers/:id`       | Get developer details + properties      | Public |
| GET    | `/api/v1/locations`            | List available locations                | Public |
| GET    | `/api/v1/search`               | Search properties (full-text + filters) | Public |

### Property Query Parameters

```
GET /api/v1/properties?
  page=1&
  limit=20&
  type=residential&
  city=Riyadh&
  minPrice=200000&
  maxPrice=800000&
  bedrooms=3&
  developer=uuid&
  sort=price&
  order=asc
```

## 5.4 Booking Endpoints

| Method | Endpoint                      | Description          | Auth                  |
| ------ | ----------------------------- | -------------------- | --------------------- |
| POST   | `/api/v1/bookings`            | Create new booking   | Authenticated         |
| GET    | `/api/v1/bookings`            | List user's bookings | Authenticated         |
| GET    | `/api/v1/bookings/:id`        | Get booking details  | Authenticated (owner) |
| PUT    | `/api/v1/bookings/:id/cancel` | Cancel a booking     | Authenticated (owner) |

### Booking Request Body

```json
{
  "unitId": "uuid",
  "customerName": "string",
  "customerEmail": "string",
  "customerPhone": "string",
  "notes": "string (optional)"
}
```

## 5.5 Favorites Endpoints

| Method | Endpoint                        | Description               | Auth          |
| ------ | ------------------------------- | ------------------------- | ------------- |
| GET    | `/api/v1/favorites`             | List saved properties     | Authenticated |
| POST   | `/api/v1/favorites/:propertyId` | Add property to favorites | Authenticated |
| DELETE | `/api/v1/favorites/:propertyId` | Remove from favorites     | Authenticated |

## 5.6 Notifications Endpoints

| Method | Endpoint                             | Description               | Auth          |
| ------ | ------------------------------------ | ------------------------- | ------------- |
| GET    | `/api/v1/notifications`              | List user notifications   | Authenticated |
| PUT    | `/api/v1/notifications/:id/read`     | Mark notification as read | Authenticated |
| PUT    | `/api/v1/notifications/read-all`     | Mark all as read          | Authenticated |
| GET    | `/api/v1/notifications/unread-count` | Get unread count          | Authenticated |

## 5.7 Content Pages Endpoints

| Method | Endpoint              | Description              | Auth   |
| ------ | --------------------- | ------------------------ | ------ |
| GET    | `/api/v1/pages/:slug` | Get content page by slug | Public |

## 5.8 Admin Endpoints

All admin endpoints require `Authorization: Bearer <token>` with role `admin` or `super_admin`.

### Admin — Users

| Method | Endpoint                         | Description                            |
| ------ | -------------------------------- | -------------------------------------- |
| GET    | `/api/v1/admin/users`            | List all users (paginated, searchable) |
| GET    | `/api/v1/admin/users/:id`        | Get user details                       |
| PUT    | `/api/v1/admin/users/:id/status` | Suspend / activate user                |
| DELETE | `/api/v1/admin/users/:id`        | Soft-delete user                       |

### Admin — Properties

| Method | Endpoint                                     | Description            |
| ------ | -------------------------------------------- | ---------------------- |
| GET    | `/api/v1/admin/properties`                   | List all properties    |
| POST   | `/api/v1/admin/properties`                   | Create new property    |
| GET    | `/api/v1/admin/properties/:id`               | Get property details   |
| PUT    | `/api/v1/admin/properties/:id`               | Update property        |
| DELETE | `/api/v1/admin/properties/:id`               | Archive property       |
| POST   | `/api/v1/admin/properties/:id/images`        | Upload property images |
| DELETE | `/api/v1/admin/properties/:id/images/:imgId` | Delete property image  |
| POST   | `/api/v1/admin/properties/:id/units`         | Add unit to property   |
| PUT    | `/api/v1/admin/units/:id`                    | Update unit            |
| DELETE | `/api/v1/admin/units/:id`                    | Remove unit            |
| POST   | `/api/v1/admin/units/:id/images`             | Upload unit images     |

### Admin — Bookings

| Method | Endpoint                            | Description                    |
| ------ | ----------------------------------- | ------------------------------ |
| GET    | `/api/v1/admin/bookings`            | List all bookings (filterable) |
| GET    | `/api/v1/admin/bookings/:id`        | Get booking details            |
| PUT    | `/api/v1/admin/bookings/:id/status` | Update booking status          |

### Admin — Developers

| Method | Endpoint                       | Description      |
| ------ | ------------------------------ | ---------------- |
| GET    | `/api/v1/admin/developers`     | List developers  |
| POST   | `/api/v1/admin/developers`     | Create developer |
| PUT    | `/api/v1/admin/developers/:id` | Update developer |
| DELETE | `/api/v1/admin/developers/:id` | Remove developer |

### Admin — Content Pages

| Method | Endpoint                  | Description        |
| ------ | ------------------------- | ------------------ |
| GET    | `/api/v1/admin/pages`     | List content pages |
| POST   | `/api/v1/admin/pages`     | Create page        |
| PUT    | `/api/v1/admin/pages/:id` | Update page        |
| DELETE | `/api/v1/admin/pages/:id` | Delete page        |

### Admin — Analytics

| Method | Endpoint                             | Description                 |
| ------ | ------------------------------------ | --------------------------- |
| GET    | `/api/v1/admin/analytics/overview`   | Dashboard statistics        |
| GET    | `/api/v1/admin/analytics/bookings`   | Booking trends (date range) |
| GET    | `/api/v1/admin/analytics/properties` | Popular properties          |
| GET    | `/api/v1/admin/analytics/users`      | User growth metrics         |

---

# 6. Authentication & Authorization

## 6.1 Authentication Flow

```
┌────────┐     POST /auth/login      ┌──────────┐
│ Client │ ──────────────────────────>│  Server  │
│        │<────────────────────────── │          │
│        │  { accessToken,           │          │
│        │    refreshToken }         │          │
│        │                           │          │
│        │  GET /api/v1/properties   │          │
│        │  Authorization: Bearer    │          │
│        │  <accessToken>            │          │
│        │ ──────────────────────────>│          │
│        │<────────────────────────── │          │
│        │  { data: [...] }          │          │
└────────┘                           └──────────┘
```

## 6.2 Token Specification

| Token              | Storage                  | Expiry     | Purpose              |
| ------------------ | ------------------------ | ---------- | -------------------- |
| Access Token (JWT) | Memory / httpOnly cookie | 15 minutes | API authorization    |
| Refresh Token      | httpOnly cookie          | 7 days     | Access token renewal |

## 6.3 JWT Payload Structure

```json
{
  "sub": "user-uuid",
  "email": "user@example.com",
  "role": "customer",
  "iat": 1741654800,
  "exp": 1741655700
}
```

## 6.4 Role-Based Access Control (RBAC)

| Role          | Permissions                                                          |
| ------------- | -------------------------------------------------------------------- |
| `customer`    | Browse properties, make bookings, manage own profile & favorites     |
| `admin`       | All customer permissions + manage listings, bookings, users, content |
| `super_admin` | All admin permissions + manage admin accounts, system configuration  |

## 6.5 Middleware Chain

```
Request → Rate Limiter → CORS → Body Parser → Auth Middleware → Role Guard → Route Handler
```

---

# 7. Frontend Technical Specifications

## 7.1 Customer Website (Next.js)

### 7.1.1 Rendering Strategy

| Page              | Strategy                              | Revalidation |
| ----------------- | ------------------------------------- | ------------ |
| Home Page         | ISR (Incremental Static Regeneration) | 60 seconds   |
| Property Listings | SSR (Server-Side Rendering)           | On request   |
| Property Detail   | ISR                                   | 30 seconds   |
| Search Results    | SSR                                   | On request   |
| User Dashboard    | CSR (Client-Side Rendering)           | —            |
| Content Pages     | SSG (Static Site Generation)          | On rebuild   |

### 7.1.2 Page Structure

```
/                           → Home page
/properties                 → Property listings (search + filter)
/properties/[slug]          → Property detail page
/properties/[slug]/[unitId] → Unit detail page
/search                     → Advanced search
/developers                 → Developer directory
/developers/[id]            → Developer profile
/login                      → Login page
/register                   → Registration page
/forgot-password            → Password reset request
/reset-password             → Password reset form
/dashboard                  → User dashboard (protected)
/dashboard/bookings         → Booking history (protected)
/dashboard/favorites        → Saved properties (protected)
/dashboard/profile          → Profile settings (protected)
/about                      → About Us
/contact                    → Contact Us
/faq                        → FAQs
/terms                      → Terms & Conditions
/privacy                    → Privacy Policy
```

### 7.1.3 Responsive Breakpoints

| Breakpoint | Width         | Target         |
| ---------- | ------------- | -------------- |
| Mobile     | 0 – 639px     | Phones         |
| Tablet     | 640 – 1023px  | Tablets        |
| Desktop    | 1024 – 1279px | Small desktops |
| Large      | 1280px+       | Large screens  |

### 7.1.4 SEO Requirements

- Dynamic meta tags (title, description, Open Graph, Twitter cards) per page
- Structured data (JSON-LD) for property listings (`RealEstateListing` schema)
- XML sitemap generation
- robots.txt configuration
- Canonical URL tags
- Alt text on all images

### 7.1.5 Internationalization (i18n)

- Default language: Arabic (RTL)
- Supported languages: Arabic (`ar`), English (`en`)
- URL strategy: `/ar/properties`, `/en/properties`
- Translation files stored in `/messages/{locale}.json`
- RTL/LTR layout switching with `dir` attribute

## 7.2 Admin Dashboard (React + MUI)

### 7.2.1 Page Structure

```
/admin/login                      → Admin login
/admin/dashboard                  → Overview dashboard
/admin/users                      → User management list
/admin/users/[id]                 → User detail
/admin/properties                 → Property management list
/admin/properties/new             → Create property
/admin/properties/[id]/edit       → Edit property
/admin/properties/[id]/units      → Manage units
/admin/bookings                   → Booking management list
/admin/bookings/[id]              → Booking detail
/admin/developers                 → Developer management
/admin/developers/new             → Create developer
/admin/developers/[id]/edit       → Edit developer
/admin/pages                      → Content page management
/admin/pages/[id]/edit            → Edit content page
/admin/analytics                  → Analytics & reports
/admin/settings                   → Platform settings
```

### 7.2.2 Key Dashboard Widgets

- **Total Users** — card with growth percentage
- **Active Listings** — card with count
- **Pending Bookings** — card with count requiring action
- **Revenue Indicator** — brokerage commission estimates
- **Recent Bookings Table** — last 10 bookings
- **Booking Trend Chart** — line chart (30/60/90 days)
- **Popular Properties Chart** — bar chart (top 10)
- **User Growth Chart** — line chart (monthly)

---

# 8. Search & Filtering

## 8.1 Search Implementation

| Feature          | Implementation                                                             |
| ---------------- | -------------------------------------------------------------------------- |
| Full-text Search | PostgreSQL `tsvector` + `tsquery` on property title, description, location |
| Autocomplete     | Redis-cached location/developer suggestions                                |
| Filters          | SQL WHERE clauses composed dynamically                                     |
| Sorting          | ORDER BY with allowed fields whitelist                                     |
| Pagination       | Offset-based with total count                                              |

## 8.2 Searchable Fields

- Property title (EN/AR)
- Property description (EN/AR)
- Developer name
- City / District
- Unit type

## 8.3 Filter Criteria

| Filter         | Type   | Example                              |
| -------------- | ------ | ------------------------------------ |
| Property Type  | Enum   | `residential`, `commercial`, `mixed` |
| Unit Type      | Enum   | `apartment`, `villa`, `office`, etc. |
| City           | String | `Riyadh`, `Jeddah`                   |
| District       | String | `Al Olaya`                           |
| Min Price      | Number | `200000`                             |
| Max Price      | Number | `800000`                             |
| Bedrooms       | Number | `3`                                  |
| Bathrooms      | Number | `2`                                  |
| Min Area (sqm) | Number | `100`                                |
| Max Area (sqm) | Number | `300`                                |
| Developer      | UUID   | Developer ID                         |
| Availability   | Enum   | `available`                          |

---

# 9. Caching Strategy

## 9.1 Redis Cache Layers

| Data                | Cache Key Pattern     | TTL    | Invalidation        |
| ------------------- | --------------------- | ------ | ------------------- |
| Featured Properties | `properties:featured` | 5 min  | On property update  |
| Property Detail     | `property:{slug}`     | 2 min  | On property update  |
| Location List       | `locations:all`       | 1 hour | On location change  |
| Developer List      | `developers:all`      | 1 hour | On developer change |
| Search Results      | `search:{hash}`       | 3 min  | Time-based expiry   |
| User Session        | `session:{userId}`    | 15 min | On logout           |
| Rate Limiting       | `ratelimit:{ip}`      | 1 min  | Auto-expire         |

## 9.2 Cache Invalidation

- Use event-driven invalidation: when an admin updates a property, publish an event that clears associated cache keys.
- Pattern-based deletion for search result caches on data changes.

---

# 10. File Upload & Media Management

## 10.1 Image Specifications

| Type           | Max Size | Formats         | Max Dimensions | Thumbnail |
| -------------- | -------- | --------------- | -------------- | --------- |
| Property Image | 5 MB     | JPEG, PNG, WebP | 2400 × 1600    | 400 × 267 |
| Floor Plan     | 10 MB    | JPEG, PNG, PDF  | 3000 × 3000    | 600 × 600 |
| Profile Avatar | 2 MB     | JPEG, PNG       | 500 × 500      | 100 × 100 |
| Developer Logo | 2 MB     | JPEG, PNG, SVG  | 800 × 800      | 200 × 200 |

## 10.2 Upload Workflow

1. Client sends file via `multipart/form-data`
2. Server validates file type, size, and dimensions
3. Image is processed (resized, compressed, thumbnail generated) using **Sharp**
4. Processed images uploaded to S3 bucket
5. CDN URL returned and stored in database

## 10.3 Image Processing

- Auto-orientation based on EXIF data
- WebP conversion for optimized delivery
- Progressive JPEG for fallback
- Thumbnail generation for grid/list views

---

# 11. Notification System

## 11.1 Notification Types

| Event                 | Channel        | Recipient        |
| --------------------- | -------------- | ---------------- |
| Booking Created       | In-app + Email | Customer + Admin |
| Booking Confirmed     | In-app + Email | Customer         |
| Booking Cancelled     | In-app + Email | Customer + Admin |
| Password Reset        | Email          | Customer         |
| Email Verification    | Email          | Customer         |
| Account Suspended     | Email          | Customer         |
| New User Registration | In-app         | Admin            |

## 11.2 Email Templates

- Built using MJML or React Email
- Responsive HTML emails
- Both Arabic and English versions
- Branding consistent with website design

## 11.3 In-App Notifications

- Stored in `notifications` table
- Polled via API endpoint (GET every 30 seconds) or WebSocket (Phase 2)
- Badge count displayed in header

---

# 12. Security Requirements

## 12.1 Application Security

| Measure                | Implementation                                           |
| ---------------------- | -------------------------------------------------------- |
| HTTPS                  | TLS 1.2+ enforced via Nginx                              |
| CORS                   | Whitelist allowed origins                                |
| CSRF Protection        | SameSite cookies + CSRF tokens                           |
| XSS Prevention         | Input sanitization + Content-Security-Policy headers     |
| SQL Injection          | Parameterized queries via Prisma ORM                     |
| Rate Limiting          | express-rate-limit (100 req/min general, 5/min for auth) |
| Helmet                 | HTTP security headers via helmet middleware              |
| Input Validation       | Zod schemas on all incoming payloads                     |
| File Upload Validation | Type checking, size limits, malware scanning             |
| Password Policy        | Min 8 chars, 1 uppercase, 1 lowercase, 1 number          |

## 12.2 Data Protection

- Passwords hashed with **bcrypt** (salt rounds: 12)
- Sensitive data encrypted at rest (database-level encryption)
- PII access logged in audit trail
- GDPR-aligned data deletion capability
- Database connection via SSL

## 12.3 Infrastructure Security

- SSH key-based access only (no password auth)
- Firewall rules: only ports 80, 443, 22 open
- Database not publicly accessible (private subnet)
- Environment variables for secrets (never committed to VCS)
- Regular dependency vulnerability scanning (`npm audit`)

---

# 13. Performance Requirements

## 13.1 Performance Targets

| Metric                         | Target  |
| ------------------------------ | ------- |
| Time to First Byte (TTFB)      | < 500ms |
| Largest Contentful Paint (LCP) | < 2.5s  |
| First Input Delay (FID)        | < 100ms |
| Cumulative Layout Shift (CLS)  | < 0.1   |
| API Response Time (p95)        | < 2s    |
| Page Load Time                 | < 3s    |
| Concurrent Users               | 500+    |

## 13.2 Optimization Strategies

| Layer          | Strategy                                                                    |
| -------------- | --------------------------------------------------------------------------- |
| Frontend       | Code splitting, lazy loading, image optimization (WebP, lazy), tree-shaking |
| API            | Response compression (gzip/brotli), pagination, field selection             |
| Database       | Indexing, query optimization, connection pooling (pgBouncer)                |
| Caching        | Redis for hot data, HTTP cache headers, CDN for static assets               |
| Infrastructure | Load balancer, horizontal scaling, auto-scaling policies                    |

---

# 14. Testing Requirements

## 14.1 Testing Strategy

| Test Type         | Tool                  | Coverage Target         |
| ----------------- | --------------------- | ----------------------- |
| Unit Tests        | Jest                  | 80%+ for business logic |
| Integration Tests | Jest + Supertest      | All API endpoints       |
| E2E Tests         | Cypress / Playwright  | Critical user flows     |
| Component Tests   | React Testing Library | Key UI components       |
| Load Tests        | k6 / Artillery        | Performance benchmarks  |
| Security Tests    | OWASP ZAP             | Vulnerability scanning  |

## 14.2 Critical Test Scenarios

1. User registration and email verification flow
2. User login, token refresh, and logout
3. Property search with various filter combinations
4. Full booking workflow (select → enter info → review → confirm)
5. Booking cancellation
6. Admin CRUD operations for properties and units
7. Admin booking status updates
8. Image upload and processing pipeline
9. Role-based access enforcement
10. Rate limiting verification
11. Concurrent booking conflict resolution
12. Pagination and sorting accuracy

---

# 15. DevOps & Deployment

## 15.1 Environment Strategy

| Environment | Purpose            | URL Pattern                         |
| ----------- | ------------------ | ----------------------------------- |
| Development | Local development  | `localhost:3000` / `localhost:3001` |
| Staging     | QA and UAT testing | `staging.deyar.com`                 |
| Production  | Live platform      | `www.deyar.com`                     |

## 15.2 Docker Configuration

```yaml
# docker-compose.yml (development)
services:
  api:
    build: ./backend
    ports: ["4000:4000"]
    depends_on: [postgres, redis]
    environment:
      DATABASE_URL: postgresql://...
      REDIS_URL: redis://redis:6379
      JWT_SECRET: ${JWT_SECRET}

  web:
    build: ./frontend
    ports: ["3000:3000"]
    depends_on: [api]

  admin:
    build: ./admin
    ports: ["3001:3001"]
    depends_on: [api]

  postgres:
    image: postgres:15
    ports: ["5432:5432"]
    volumes: [pgdata:/var/lib/postgresql/data]

  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]
```

## 15.3 CI/CD Pipeline (GitHub Actions)

```
Push to branch
  → Lint (ESLint + Prettier)
  → Type Check (tsc --noEmit)
  → Unit Tests
  → Integration Tests
  → Build
  → [staging branch] Deploy to Staging
  → [main branch] Deploy to Production (manual approval)
```

## 15.4 Monitoring & Logging

| Aspect                 | Tool                  | Details                                 |
| ---------------------- | --------------------- | --------------------------------------- |
| Process Manager        | PM2                   | Clustering, auto-restart, memory limits |
| Application Monitoring | Prometheus + Grafana  | Request rates, error rates, latency     |
| Error Tracking         | Sentry                | Frontend + Backend error capture        |
| Log Management         | Winston → ELK / Loki  | Structured JSON logging                 |
| Uptime Monitoring      | UptimeRobot / Pingdom | HTTP endpoint checks (1-min intervals)  |
| Database Monitoring    | pg_stat_statements    | Slow query tracking                     |

## 15.5 Backup Strategy

| Data               | Frequency                | Retention  | Method                |
| ------------------ | ------------------------ | ---------- | --------------------- |
| PostgreSQL         | Daily + WAL archiving    | 30 days    | pg_dump + S3          |
| Redis              | Every 6 hours (RDB)      | 7 days     | redis-cli bgsave + S3 |
| File Storage (S3)  | Cross-region replication | Indefinite | S3 replication        |
| Application Config | On every deployment      | Indefinite | Git repository        |

---

# 16. Project Structure

```
deyar/
├── frontend/                    # Next.js Customer Website
│   ├── public/
│   │   ├── images/
│   │   └── locales/
│   ├── src/
│   │   ├── app/                 # App Router pages
│   │   │   ├── [locale]/
│   │   │   │   ├── page.tsx     # Home
│   │   │   │   ├── properties/
│   │   │   │   ├── search/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   └── layout.tsx
│   │   ├── components/
│   │   │   ├── common/          # Header, Footer, Navbar
│   │   │   ├── property/        # PropertyCard, PropertyGrid
│   │   │   ├── booking/         # BookingForm, BookingSteps
│   │   │   ├── search/          # SearchBar, FilterPanel
│   │   │   └── ui/              # Button, Input, Modal
│   │   ├── hooks/               # Custom React hooks
│   │   ├── lib/                 # API client, utilities
│   │   ├── stores/              # Zustand stores
│   │   ├── types/               # TypeScript interfaces
│   │   └── messages/            # i18n translation files
│   ├── next.config.js
│   ├── tailwind.config.ts
│   └── package.json
│
├── admin/                       # React Admin Dashboard
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/            # API service layer
│   │   ├── stores/
│   │   └── types/
│   ├── vite.config.ts
│   └── package.json
│
├── backend/                     # Node.js Express API
│   ├── src/
│   │   ├── config/              # Database, Redis, S3 config
│   │   ├── controllers/         # Route handlers
│   │   ├── middleware/           # Auth, validation, error handling
│   │   ├── models/              # Prisma schema reference
│   │   ├── routes/              # Express route definitions
│   │   ├── services/            # Business logic layer
│   │   ├── utils/               # Helpers, validators
│   │   ├── types/               # TypeScript definitions
│   │   └── app.ts               # Express app setup
│   ├── prisma/
│   │   ├── schema.prisma        # Database schema
│   │   ├── migrations/          # Migration files
│   │   └── seed.ts              # Seed data script
│   ├── tests/
│   │   ├── unit/
│   │   └── integration/
│   └── package.json
│
├── docker-compose.yml
├── .github/
│   └── workflows/
│       └── ci.yml
├── .env.example
└── README.md
```

---

# 17. Environment Variables

```env
# Backend
NODE_ENV=development
PORT=4000
DATABASE_URL=postgresql://user:pass@localhost:5432/deyar
REDIS_URL=redis://localhost:6379
JWT_SECRET=<random-256-bit-key>
JWT_REFRESH_SECRET=<random-256-bit-key>
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# AWS S3
AWS_ACCESS_KEY_ID=<key>
AWS_SECRET_ACCESS_KEY=<secret>
AWS_REGION=me-south-1
AWS_S3_BUCKET=deyar-uploads

# Email
SMTP_HOST=smtp.provider.com
SMTP_PORT=587
SMTP_USER=<user>
SMTP_PASS=<pass>
EMAIL_FROM=noreply@deyar.com

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GOOGLE_MAPS_KEY=<key>

# Admin
VITE_API_URL=http://localhost:4000/api/v1
```

---

# 18. Phase Roadmap — Technical Milestones

## Phase 1: MVP (Weeks 1–10)

| Week | Milestone                                              |
| ---- | ------------------------------------------------------ |
| 1–2  | Project setup, database schema, authentication API     |
| 3–4  | Property & unit CRUD APIs, image upload pipeline       |
| 5–6  | Booking API, notification system, admin dashboard core |
| 7–8  | Customer website: home, listings, detail, search pages |
| 9    | Booking flow UI, user dashboard, content pages         |
| 10   | Integration testing, bug fixes, staging deployment     |

## Phase 2 (Weeks 11–16)

| Week  | Milestone                                                     |
| ----- | ------------------------------------------------------------- |
| 11–12 | Advanced filters, property comparison feature                 |
| 13–14 | Favorites system, enhanced admin analytics                    |
| 15–16 | Performance optimization, load testing, production deployment |

## Phase 3 (Weeks 17–22)

| Week  | Milestone                                    |
| ----- | -------------------------------------------- |
| 17–18 | Multi-language support (full Arabic/English) |
| 19–20 | External API integrations                    |
| 21–22 | CRM integration, final QA, documentation     |

---

# 19. Acceptance Criteria (Technical)

| #   | Criteria                                                            | Validation Method                |
| --- | ------------------------------------------------------------------- | -------------------------------- |
| 1   | All API endpoints return correct responses with proper status codes | Integration tests with Supertest |
| 2   | JWT authentication and RBAC enforced on all protected routes        | Auth test suite                  |
| 3   | Database migrations run cleanly on fresh PostgreSQL instance        | `prisma migrate deploy`          |
| 4   | All pages render correctly on Chrome, Firefox, Safari, Edge         | Cross-browser E2E tests          |
| 5   | Website fully responsive across mobile, tablet, desktop             | Visual regression tests          |
| 6   | Page load time < 3 seconds on 3G network                            | Lighthouse audit                 |
| 7   | API response time < 2 seconds (p95)                                 | Load test report                 |
| 8   | Image upload, processing, and CDN delivery functional               | Manual + automated tests         |
| 9   | Booking workflow completes end-to-end without errors                | E2E test (Cypress/Playwright)    |
| 10  | Admin can CRUD properties, units, users, and bookings               | E2E test suite                   |
| 11  | Search returns relevant results with applied filters                | Search integration tests         |
| 12  | Redis cache populated and invalidated correctly                     | Cache integration tests          |
| 13  | All environment variables documented and secrets secured            | Deployment checklist             |
| 14  | CI/CD pipeline passes lint, type check, and tests                   | GitHub Actions green build       |
| 15  | 99.9% uptime maintained post-launch                                 | Uptime monitoring dashboard      |

---

_End of Technical Requirements Document_
