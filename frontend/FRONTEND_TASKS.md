# DEYAR Frontend — Development Tasks

## Project Setup & Configuration

| #   | Task                                                                            | Status  | Priority | Notes                       |
| --- | ------------------------------------------------------------------------------- | ------- | -------- | --------------------------- |
| 1.1 | Initialize Next.js 14 project with TypeScript + Tailwind                        | ✅ Done | High     | App Router, src directory   |
| 1.2 | Install dependencies (Zustand, Axios, React Hook Form, Zod, next-intl, Leaflet) | ✅ Done | High     | All installed               |
| 1.3 | Configure Tailwind theme (primary colors, fonts, custom breakpoints)            | ⬜ TODO | High     | Match brand guidelines      |
| 1.4 | Configure ESLint + Prettier                                                     | ⬜ TODO | Medium   | Consistent code formatting  |
| 1.5 | Setup environment variables (.env.local)                                        | ⬜ TODO | High     | API URL, Maps key, Site URL |
| 1.6 | Configure next.config.js (images domains, i18n, redirects)                      | ⬜ TODO | High     | External image domains      |
| 1.7 | Install and configure `clsx` for class merging                                  | ⬜ TODO | Low      | Used in `cn()` utility      |

---

## Core Infrastructure

| #    | Task                                        | Status  | Priority | Notes                               |
| ---- | ------------------------------------------- | ------- | -------- | ----------------------------------- |
| 2.1  | API client setup (Axios with interceptors)  | ✅ Done | High     | Token refresh, auth headers         |
| 2.2  | API service layer (all endpoint functions)  | ✅ Done | High     | Auth, Properties, Bookings, etc.    |
| 2.3  | TypeScript type definitions                 | ✅ Done | High     | All entities + API responses        |
| 2.4  | Constants file (types, statuses, nav links) | ✅ Done | High     | AR/EN labels                        |
| 2.5  | Utility functions (formatting, helpers)     | ✅ Done | High     | Currency, dates, status colors      |
| 2.6  | Zustand auth store                          | ✅ Done | High     | User state, login/logout            |
| 2.7  | Zustand search/filter store                 | ✅ Done | High     | Filters, pagination                 |
| 2.8  | Zustand favorites store                     | ✅ Done | Medium   | Favorite IDs set                    |
| 2.9  | Custom useAuth hook                         | ✅ Done | High     | Login, register, logout, auto-fetch |
| 2.10 | i18n translation files (EN + AR)            | ✅ Done | High     | Full coverage: all pages            |

---

## Layout & Common Components

| #    | Task                                              | Status  | Priority | Notes                         |
| ---- | ------------------------------------------------- | ------- | -------- | ----------------------------- |
| 3.1  | Root layout (metadata, Header, Footer)            | ✅ Done | High     | SEO meta tags                 |
| 3.2  | Header component (nav, auth buttons, mobile menu) | ✅ Done | High     | Responsive, user avatar       |
| 3.3  | Footer component (links, branding)                | ✅ Done | High     | 4-column grid                 |
| 3.4  | Dashboard sidebar navigation                      | ✅ Done | High     | Active state highlighting     |
| 3.5  | Dashboard layout (auth guard + sidebar)           | ✅ Done | High     | Redirect if not authenticated |
| 3.6  | Language switcher component (AR/EN)               | ⬜ TODO | Medium   | Toggle with `next-intl`       |
| 3.7  | RTL/LTR layout switching                          | ⬜ TODO | Medium   | `dir` attribute on `<html>`   |
| 3.8  | Breadcrumb component                              | ⬜ TODO | Low      | For property/search pages     |
| 3.9  | Notification bell component (header)              | ⬜ TODO | Medium   | Badge count, dropdown         |
| 3.10 | Toast/Snackbar notification component             | ⬜ TODO | Medium   | Success/error messages        |

---

## UI Components

| #   | Task                         | Status  | Priority | Notes                              |
| --- | ---------------------------- | ------- | -------- | ---------------------------------- |
| 4.1 | Loading spinner              | ✅ Done | High     | 3 sizes                            |
| 4.2 | Pagination component         | ✅ Done | High     | With ellipsis                      |
| 4.3 | Modal component              | ✅ Done | High     | 4 sizes, backdrop close            |
| 4.4 | Button component (variants)  | ⬜ TODO | Medium   | Primary, secondary, outline, ghost |
| 4.5 | Input component (form-ready) | ⬜ TODO | Medium   | Error states, labels               |
| 4.6 | Select dropdown component    | ⬜ TODO | Low      | Styled select                      |
| 4.7 | Badge/Tag component          | ⬜ TODO | Low      | Status pills                       |
| 4.8 | Skeleton loader component    | ⬜ TODO | Medium   | Cards, tables, text                |
| 4.9 | Empty state component        | ⬜ TODO | Low      | Icon + message + CTA               |

---

## Property Components

| #   | Task                                | Status  | Priority | Notes                              |
| --- | ----------------------------------- | ------- | -------- | ---------------------------------- |
| 5.1 | Property card component             | ✅ Done | High     | Image, price, location, type badge |
| 5.2 | Property grid component             | ✅ Done | High     | Responsive 3-column grid           |
| 5.3 | Property gallery (image viewer)     | ✅ Done | High     | Main image + thumbnails            |
| 5.4 | Unit card component                 | ✅ Done | High     | Beds, baths, area, price, book CTA |
| 5.5 | Property map component (Leaflet)    | ⬜ TODO | Medium   | Pin on map with popup              |
| 5.6 | Amenities list component            | ⬜ TODO | Low      | Icon + label pills                 |
| 5.7 | Payment plan display component      | ⬜ TODO | Medium   | Breakdown table                    |
| 5.8 | Property share button               | ⬜ TODO | Low      | Copy link, social share            |
| 5.9 | Favorite toggle button (heart icon) | ⬜ TODO | Medium   | On property cards + detail         |

---

## Search & Filter Components

| #   | Task                     | Status  | Priority | Notes                     |
| --- | ------------------------ | ------- | -------- | ------------------------- |
| 6.1 | Search bar (with submit) | ✅ Done | High     | Rounded, 3 sizes          |
| 6.2 | Filter panel (sidebar)   | ✅ Done | High     | All filter criteria       |
| 6.3 | Mobile filter drawer     | ⬜ TODO | Medium   | Slide-in from bottom      |
| 6.4 | Active filter tags       | ⬜ TODO | Medium   | Removable tag chips       |
| 6.5 | Search autocomplete      | ⬜ TODO | Low      | Redis-backed suggestions  |
| 6.6 | Results count + sort bar | ⬜ TODO | Medium   | "X results • Sort by ..." |

---

## Booking Components

| #   | Task                         | Status  | Priority | Notes                      |
| --- | ---------------------------- | ------- | -------- | -------------------------- |
| 7.1 | Booking form (3-step wizard) | ✅ Done | High     | Zod validation, API submit |
| 7.2 | Booking success view         | ✅ Done | High     | Reference code, CTA links  |
| 7.3 | Booking cancellation dialog  | ⬜ TODO | Medium   | Reason text + confirm      |

---

## Pages — Public

| #    | Task                                                  | Status  | Priority | Notes                   |
| ---- | ----------------------------------------------------- | ------- | -------- | ----------------------- |
| 8.1  | Home page (hero, featured, cities, developers, why)   | ✅ Done | High     | ISR strategy            |
| 8.2  | Properties listing page (grid + filters + pagination) | ✅ Done | High     | SSR                     |
| 8.3  | Property detail page (gallery, info, units, booking)  | ✅ Done | High     | ISR                     |
| 8.4  | Search results page                                   | ✅ Done | High     | SSR                     |
| 8.5  | Developers directory page                             | ✅ Done | High     | Grid of developer cards |
| 8.6  | Developer detail page (profile + properties)          | ✅ Done | Medium   | —                       |
| 8.7  | About page                                            | ✅ Done | Low      | Static content          |
| 8.8  | Contact page (form)                                   | ✅ Done | Medium   | —                       |
| 8.9  | FAQ page                                              | ✅ Done | Low      | Accordion-style         |
| 8.10 | Terms & Conditions page                               | ✅ Done | Low      | CMS content             |
| 8.11 | Privacy Policy page                                   | ✅ Done | Low      | CMS content             |
| 8.12 | Unit detail page (`/properties/[slug]/[unitId]`)      | ⬜ TODO | Medium   | Dedicated unit view     |

---

## Pages — Auth

| #   | Task                    | Status  | Priority | Notes                           |
| --- | ----------------------- | ------- | -------- | ------------------------------- |
| 9.1 | Login page              | ✅ Done | High     | Form + validation               |
| 9.2 | Register page           | ✅ Done | High     | Form + password rules           |
| 9.3 | Forgot password page    | ✅ Done | High     | Email input + success message   |
| 9.4 | Reset password page     | ⬜ TODO | High     | Token-based password reset form |
| 9.5 | Email verification page | ⬜ TODO | Medium   | Token-based verification        |

---

## Pages — Dashboard (Protected)

| #    | Task                                          | Status  | Priority | Notes                     |
| ---- | --------------------------------------------- | ------- | -------- | ------------------------- |
| 10.1 | Dashboard overview (stats, recent bookings)   | ✅ Done | High     | Cards + list              |
| 10.2 | My bookings page (list + cancel)              | ✅ Done | High     | Status badges, cancel CTA |
| 10.3 | Favorites page (saved properties grid)        | ✅ Done | High     | Property grid             |
| 10.4 | Profile settings page (name, phone, password) | ✅ Done | High     | Two forms                 |
| 10.5 | Notifications page                            | ⬜ TODO | Medium   | List with mark-as-read    |

---

## SEO & Performance

| #    | Task                                                  | Status  | Priority | Notes                  |
| ---- | ----------------------------------------------------- | ------- | -------- | ---------------------- |
| 11.1 | Dynamic meta tags per page                            | ⬜ TODO | High     | Title, description, OG |
| 11.2 | JSON-LD structured data (RealEstateListing)           | ⬜ TODO | High     | Property pages         |
| 11.3 | XML sitemap generation                                | ⬜ TODO | Medium   | Dynamic routes         |
| 11.4 | robots.txt configuration                              | ⬜ TODO | Medium   | —                      |
| 11.5 | Next.js Image optimization (WebP, lazy loading)       | ⬜ TODO | High     | All images             |
| 11.6 | Lighthouse audit (LCP < 2.5s, FID < 100ms, CLS < 0.1) | ⬜ TODO | High     | Target scores          |
| 11.7 | Code splitting & lazy loading (dynamic imports)       | ⬜ TODO | Medium   | Modal, maps, etc.      |

---

## Internationalization (i18n)

| #    | Task                                         | Status  | Priority | Notes                 |
| ---- | -------------------------------------------- | ------- | -------- | --------------------- |
| 12.1 | Configure next-intl with locale routing      | ⬜ TODO | High     | `/ar/`, `/en/` prefix |
| 12.2 | Wrap all pages in `[locale]` dynamic segment | ⬜ TODO | High     | Route restructure     |
| 12.3 | RTL stylesheet / Tailwind RTL plugin         | ⬜ TODO | High     | Arabic layout         |
| 12.4 | Language switcher in header                  | ⬜ TODO | Medium   | —                     |
| 12.5 | Translate all hardcoded strings              | ⬜ TODO | Medium   | Use translation files |

---

## Testing

| #    | Task                                              | Status  | Priority | Notes          |
| ---- | ------------------------------------------------- | ------- | -------- | -------------- |
| 13.1 | Setup Jest + React Testing Library                | ⬜ TODO | High     | —              |
| 13.2 | Unit tests for utility functions                  | ⬜ TODO | High     | —              |
| 13.3 | Component tests (PropertyCard, BookingForm, etc.) | ⬜ TODO | Medium   | —              |
| 13.4 | E2E tests with Cypress/Playwright                 | ⬜ TODO | Medium   | Critical flows |
| 13.5 | Visual regression tests                           | ⬜ TODO | Low      | Cross-browser  |

---

## Summary

| Category            | Done   | TODO   | Total  |
| ------------------- | ------ | ------ | ------ |
| Setup & Config      | 2      | 5      | 7      |
| Core Infrastructure | 10     | 0      | 10     |
| Layout & Common     | 5      | 5      | 10     |
| UI Components       | 3      | 6      | 9      |
| Property Components | 4      | 5      | 9      |
| Search & Filter     | 2      | 4      | 6      |
| Booking Components  | 2      | 1      | 3      |
| Public Pages        | 11     | 1      | 12     |
| Auth Pages          | 3      | 2      | 5      |
| Dashboard Pages     | 4      | 1      | 5      |
| SEO & Performance   | 0      | 7      | 7      |
| i18n                | 0      | 5      | 5      |
| Testing             | 0      | 5      | 5      |
| **TOTAL**           | **46** | **47** | **93** |
