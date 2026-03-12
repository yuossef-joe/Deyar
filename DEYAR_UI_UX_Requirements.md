# UI/UX Requirements Document

## Project Title

**DEYAR — Building Real Value**

## Document Version

Version: 1.0  
Date: March 11, 2026  
Based on: DEYAR BRD v1.0 & TRD v1.0

---

# 1. Introduction

This document defines the complete UI/UX requirements for the DEYAR real estate brokerage platform. It covers design principles, visual identity, component specifications, page-by-page wireframe descriptions, interaction patterns, accessibility standards, and responsive behavior for both the **Customer Website** and the **Admin Dashboard**.

---

# 2. Design Philosophy & Principles

## 2.1 Core Design Principles

| Principle       | Description                                                                                                                             |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Clarity**     | Every page communicates its purpose immediately. Property information is structured, scannable, and unambiguous.                        |
| **Trust**       | Professional, polished visuals that convey reliability. Consistent branding, verified badges, and transparent pricing build confidence. |
| **Simplicity**  | Minimize cognitive load. Users should find a property and book it in the fewest steps possible.                                         |
| **Speed**       | Perceived performance matters. Skeleton loaders, optimistic UI updates, and progressive image loading keep the experience fast.         |
| **Inclusivity** | Full RTL/LTR support, bilingual content (Arabic/English), and WCAG 2.1 AA accessibility compliance.                                     |

## 2.2 Design Approach

- **Mobile-First**: Design for mobile screens first, then scale up to tablet and desktop.
- **Content-First**: Property images and key details (price, location, bedrooms) are always the visual priority.
- **Progressive Disclosure**: Show essential information upfront; reveal details on demand (expandable sections, tabs, modals).
- **Consistent Patterns**: Reusable components and predictable navigation reduce learning curve.

---

# 3. Brand Identity & Visual Language

## 3.1 Color Palette

### Primary Colors

| Color          | Hex       | Usage                                                        |
| -------------- | --------- | ------------------------------------------------------------ |
| **DEYAR Blue** | `#1A3C6E` | Primary brand color — headers, CTAs, navigation              |
| **DEYAR Gold** | `#C8963E` | Accent color — highlights, featured badges, premium elements |
| **White**      | `#FFFFFF` | Backgrounds, cards, negative space                           |

### Secondary Colors

| Color             | Hex       | Usage                                       |
| ----------------- | --------- | ------------------------------------------- |
| **Dark Charcoal** | `#1E1E1E` | Primary text                                |
| **Medium Gray**   | `#6B7280` | Secondary text, captions                    |
| **Light Gray**    | `#F3F4F6` | Section backgrounds, dividers               |
| **Soft Blue**     | `#EBF0F7` | Hover states, selected states, info banners |

### Status Colors

| Color             | Hex       | Usage                                             |
| ----------------- | --------- | ------------------------------------------------- |
| **Success Green** | `#16A34A` | Available status, success messages, confirmations |
| **Warning Amber** | `#F59E0B` | Reserved status, pending states, caution alerts   |
| **Error Red**     | `#DC2626` | Sold status, error messages, destructive actions  |
| **Info Blue**     | `#2563EB` | Informational messages, links                     |

### Gradients

| Gradient      | Specification                                       | Usage                                  |
| ------------- | --------------------------------------------------- | -------------------------------------- |
| Hero Gradient | `linear-gradient(135deg, #1A3C6E 0%, #2A5298 100%)` | Hero sections, overlay on hero images  |
| Gold Accent   | `linear-gradient(90deg, #C8963E 0%, #E5B563 100%)`  | Featured property badges, premium CTAs |

## 3.2 Typography

### Font Families

| Language  | Font                 | Fallbacks                              | Source                    |
| --------- | -------------------- | -------------------------------------- | ------------------------- |
| English   | **Inter**            | `system-ui, -apple-system, sans-serif` | Google Fonts              |
| Arabic    | **Noto Kufi Arabic** | `Tahoma, Arial, sans-serif`            | Google Fonts              |
| Monospace | **JetBrains Mono**   | `Consolas, monospace`                  | Google Fonts (admin only) |

### Type Scale

| Element            | Size (Desktop)  | Size (Mobile)   | Weight         | Line Height |
| ------------------ | --------------- | --------------- | -------------- | ----------- |
| H1 — Page Title    | 36px / 2.25rem  | 28px / 1.75rem  | 700 (Bold)     | 1.2         |
| H2 — Section Title | 28px / 1.75rem  | 22px / 1.375rem | 600 (Semibold) | 1.3         |
| H3 — Card Title    | 20px / 1.25rem  | 18px / 1.125rem | 600 (Semibold) | 1.4         |
| H4 — Subsection    | 18px / 1.125rem | 16px / 1rem     | 600 (Semibold) | 1.4         |
| Body Large         | 18px / 1.125rem | 16px / 1rem     | 400 (Regular)  | 1.6         |
| Body               | 16px / 1rem     | 14px / 0.875rem | 400 (Regular)  | 1.6         |
| Body Small         | 14px / 0.875rem | 13px / 0.813rem | 400 (Regular)  | 1.5         |
| Caption            | 12px / 0.75rem  | 12px / 0.75rem  | 400 (Regular)  | 1.4         |
| Button             | 16px / 1rem     | 14px / 0.875rem | 500 (Medium)   | 1.0         |
| Label              | 14px / 0.875rem | 13px / 0.813rem | 500 (Medium)   | 1.0         |
| Price (Large)      | 28px / 1.75rem  | 22px / 1.375rem | 700 (Bold)     | 1.2         |
| Price (Card)       | 20px / 1.25rem  | 18px / 1.125rem | 700 (Bold)     | 1.2         |

## 3.3 Spacing System

Based on a **4px base unit** with a consistent spacing scale:

| Token      | Value | Usage                                |
| ---------- | ----- | ------------------------------------ |
| `space-1`  | 4px   | Tight gaps (icon + label)            |
| `space-2`  | 8px   | Compact padding (badges, tags)       |
| `space-3`  | 12px  | Inner element spacing                |
| `space-4`  | 16px  | Standard padding, card inner spacing |
| `space-5`  | 20px  | Form field spacing                   |
| `space-6`  | 24px  | Section gaps                         |
| `space-8`  | 32px  | Major section padding                |
| `space-10` | 40px  | Large section gaps                   |
| `space-12` | 48px  | Page section separators              |
| `space-16` | 64px  | Major page blocks                    |
| `space-20` | 80px  | Top-level page sections              |

## 3.4 Border Radius

| Token          | Value  | Usage                            |
| -------------- | ------ | -------------------------------- |
| `rounded-sm`   | 4px    | Badges, tags                     |
| `rounded-md`   | 8px    | Buttons, inputs, small cards     |
| `rounded-lg`   | 12px   | Cards, modals                    |
| `rounded-xl`   | 16px   | Image containers, featured cards |
| `rounded-full` | 9999px | Avatars, circular buttons        |

## 3.5 Shadows

| Token          | Value                              | Usage                             |
| -------------- | ---------------------------------- | --------------------------------- |
| `shadow-sm`    | `0 1px 2px rgba(0,0,0,0.05)`       | Subtle elevation (inputs, badges) |
| `shadow-md`    | `0 4px 6px rgba(0,0,0,0.07)`       | Cards at rest                     |
| `shadow-lg`    | `0 10px 15px rgba(0,0,0,0.10)`     | Cards on hover, dropdowns         |
| `shadow-xl`    | `0 20px 25px rgba(0,0,0,0.12)`     | Modals, dialogs                   |
| `shadow-inner` | `inset 0 2px 4px rgba(0,0,0,0.06)` | Pressed states, input focus       |

## 3.6 Iconography

| Aspect       | Specification                                     |
| ------------ | ------------------------------------------------- |
| Icon Library | Lucide React (primary), Heroicons (supplementary) |
| Default Size | 20px × 20px (inline), 24px × 24px (standalone)    |
| Stroke Width | 1.5px                                             |
| Color        | Inherits text color by default                    |
| Touch Target | Minimum 44px × 44px clickable area around icons   |

## 3.7 Logo Usage

| Context        | Format                                | Min Size    |
| -------------- | ------------------------------------- | ----------- |
| Website Header | SVG (horizontal logo)                 | 120px width |
| Mobile Header  | SVG (icon-only mark)                  | 32px × 32px |
| Footer         | SVG (horizontal logo, reversed/white) | 100px width |
| Favicon        | ICO / PNG                             | 32px × 32px |
| Open Graph     | PNG                                   | 1200 × 630  |

---

# 4. Responsive Design

## 4.1 Breakpoints

| Breakpoint            | Width         | Columns | Gutter | Margin                   |
| --------------------- | ------------- | ------- | ------ | ------------------------ |
| **Mobile (xs)**       | 0 – 639px     | 4       | 16px   | 16px                     |
| **Tablet (sm)**       | 640 – 767px   | 8       | 20px   | 24px                     |
| **Tablet Lg (md)**    | 768 – 1023px  | 8       | 24px   | 32px                     |
| **Desktop (lg)**      | 1024 – 1279px | 12      | 24px   | 40px                     |
| **Desktop XL (xl)**   | 1280 – 1535px | 12      | 32px   | Auto (max-width: 1280px) |
| **Desktop 2XL (2xl)** | 1536px+       | 12      | 32px   | Auto (max-width: 1440px) |

## 4.2 Layout Adaptations

### Navigation

| Breakpoint | Behavior                                                        |
| ---------- | --------------------------------------------------------------- |
| Mobile     | Hamburger menu → slide-in drawer from right (LTR) or left (RTL) |
| Tablet     | Horizontal navigation with collapsed secondary items            |
| Desktop    | Full horizontal navigation with all items visible               |

### Property Grid

| Breakpoint | Cards per Row  | Card Style                                          |
| ---------- | -------------- | --------------------------------------------------- |
| Mobile     | 1 (full width) | Horizontal card (image left, info right) or stacked |
| Tablet     | 2              | Vertical card                                       |
| Desktop    | 3              | Vertical card                                       |
| Desktop XL | 4              | Vertical card                                       |

### Search Bar

| Breakpoint | Behavior                                                      |
| ---------- | ------------------------------------------------------------- |
| Mobile     | Compact bar with icon → expands to full-screen overlay on tap |
| Tablet     | Inline search bar with key filters visible                    |
| Desktop    | Full search bar with all filter dropdowns inline              |

### Booking Form

| Breakpoint | Layout                                               |
| ---------- | ---------------------------------------------------- |
| Mobile     | Full-width stacked form, sticky bottom CTA           |
| Tablet     | Two-column layout, sidebar summary                   |
| Desktop    | Three-column layout: form + property summary sidebar |

---

# 5. Component Library

## 5.1 Buttons

### Variants

| Variant       | Style                                             | Usage                                       |
| ------------- | ------------------------------------------------- | ------------------------------------------- |
| **Primary**   | Solid `#1A3C6E` background, white text            | Main CTAs: "Book Now", "Search", "Register" |
| **Secondary** | Outlined `#1A3C6E` border, transparent background | Secondary actions: "View Details", "Save"   |
| **Ghost**     | No border, no background, text color only         | Tertiary actions: "Cancel", "Back"          |
| **Danger**    | Solid `#DC2626` background, white text            | Destructive: "Delete", "Remove"             |
| **Gold**      | Solid `#C8963E` background, white text            | Premium CTAs: "Featured", "Contact"         |

### Sizes

| Size             | Padding   | Font Size | Height |
| ---------------- | --------- | --------- | ------ |
| Small (sm)       | 8px 16px  | 14px      | 32px   |
| Medium (md)      | 10px 20px | 16px      | 40px   |
| Large (lg)       | 12px 28px | 16px      | 48px   |
| Extra Large (xl) | 14px 32px | 18px      | 56px   |

### States

| State          | Visual Change                                                 |
| -------------- | ------------------------------------------------------------- |
| Default        | Base appearance                                               |
| Hover          | 10% darker background, `shadow-md`, smooth transition (150ms) |
| Active/Pressed | 15% darker, `shadow-inner`, slight scale down (0.98)          |
| Focused        | 2px offset ring in `#2563EB`, visible focus indicator         |
| Disabled       | 50% opacity, `cursor: not-allowed`, no interaction            |
| Loading        | Spinner icon replaces text, disabled interaction              |

### Icon Buttons

- Icon-only buttons must have `aria-label` for accessibility
- Minimum touch target: 44px × 44px
- Used for: favorite heart, share, close modal, notifications bell

## 5.2 Form Controls

### Text Input

| Property      | Specification                                                       |
| ------------- | ------------------------------------------------------------------- |
| Height        | 44px (mobile), 40px (desktop)                                       |
| Border        | 1px solid `#D1D5DB`                                                 |
| Border Radius | 8px                                                                 |
| Padding       | 12px 16px                                                           |
| Font Size     | 16px (mobile — prevents zoom), 14px (desktop)                       |
| Focus State   | Border color `#1A3C6E`, box-shadow `0 0 0 3px rgba(26,60,110,0.15)` |
| Error State   | Border color `#DC2626`, error message below in red, 14px            |
| Label         | Above input, 14px semibold, `#374151`                               |
| Placeholder   | `#9CA3AF`, italic                                                   |
| Helper Text   | Below input, 13px, `#6B7280`                                        |

### Select / Dropdown

- Custom styled dropdown matching input height and border style
- Searchable for lists > 10 items (locations, developers)
- Multi-select with checkboxes for amenity filters
- Clear selection button (×)

### Checkbox & Radio

- Custom styled (not browser default)
- 20px × 20px target with 44px touch area
- Checked state: `#1A3C6E` fill with white checkmark
- Label clickable with adequate spacing

### Range Slider (Price / Area)

- Dual-handle slider for min/max values
- Current values displayed above handles
- Track: `#E5E7EB`, active range: `#1A3C6E`
- Input fields linked for manual value entry
- Formatted with commas: `200,000 SAR`

### File Upload

- Drag-and-drop zone with dashed border
- Accepted formats shown (JPEG, PNG, WebP)
- Max size displayed
- Upload progress bar
- Image preview thumbnails with remove button
- Drag to reorder (admin)

## 5.3 Cards

### Property Card (Listing Grid)

```
┌──────────────────────────────┐
│  ┌──────────────────────── ┐ │
│  │                         │ │
│  │    Property Image       │ │
│  │    (16:10 ratio)        │ │
│  │                         │ │
│  │  [Featured] ♡           │ │
│  └─────────────────────────┘ │
│                              │
│  Apartment · 3 BR · 180 m²  │  ← Tags row
│                              │
│  Al Rimal Heights            │  ← Property title
│  📍 Riyadh, Al Olaya        │  ← Location
│                              │
│  Starting from               │
│  450,000 SAR                 │  ← Price (bold, large)
│                              │
│  [View Details →]            │  ← CTA link
└──────────────────────────────┘
```

**Specifications:**

| Aspect         | Detail                                                 |
| -------------- | ------------------------------------------------------ |
| Image Ratio    | 16:10 (320 × 200 minimum display)                      |
| Border Radius  | 12px                                                   |
| Shadow         | `shadow-md` at rest, `shadow-lg` on hover              |
| Hover          | Card lifts 2px (translateY), image zooms 1.05x         |
| Favorite Icon  | Heart icon, top-right corner of image, toggle on click |
| Featured Badge | Gold pill badge, top-left corner: "Featured"           |
| Status Badge   | Green (Available), Amber (Limited), Red (Sold Out)     |
| Transition     | 200ms ease-out for all hover effects                   |

### Property Card (List View)

```
┌──────────────────────────────────────────────────────┐
│ ┌──────────┐                                         │
│ │          │  Al Rimal Heights                       │
│ │  Image   │  📍 Riyadh, Al Olaya                   │
│ │ (1:1)    │  Apartment · 3 BR · 2 BA · 180 m²      │
│ │          │                                         │
│ │          │  Starting from 450,000 SAR    [View →]  │
│ └──────────┘                                         │
└──────────────────────────────────────────────────────┘
```

### Booking Card (User Dashboard)

```
┌──────────────────────────────────────────────────────┐
│  Booking #DYR-20260311-A4K2          ● Confirmed     │
│                                                      │
│  Al Rimal Heights — Unit A-301                       │
│  📍 Riyadh, Al Olaya                                │
│  Booked on: March 10, 2026                           │
│                                                      │
│           [View Details]    [Cancel Booking]          │
└──────────────────────────────────────────────────────┘
```

## 5.4 Navigation

### Header (Customer Website)

```
Desktop:
┌──────────────────────────────────────────────────────────────────────┐
│  [DEYAR Logo]   Properties  Developers  About  Contact   🔔  👤   │
│                                                         AR/EN      │
└──────────────────────────────────────────────────────────────────────┘

Mobile:
┌──────────────────────────────────────────────────────────────────────┐
│  [☰]     [DEYAR Logo]                              🔔   [Login]    │
└──────────────────────────────────────────────────────────────────────┘
```

**Header Specifications:**

| Aspect            | Detail                               |
| ----------------- | ------------------------------------ |
| Height            | 64px (desktop), 56px (mobile)        |
| Position          | Sticky top (`position: sticky`)      |
| Background        | White with `shadow-sm` on scroll     |
| Active Link       | Underline with `#C8963E`, 2px thick  |
| Notification Bell | Badge with unread count (red circle) |
| User Avatar       | 32px circle, dropdown on click       |
| Language Toggle   | "AR / EN" text toggle or flag icons  |
| z-index           | 50                                   |

### Mobile Navigation Drawer

```
┌─────────────────────────┐
│  ✕  Close               │
│                         │
│  👤 Ahmed               │
│  ahmed@email.com        │
│  ─────────────────────  │
│  🏠 Home                │
│  🏗️ Properties          │
│  🏢 Developers          │
│  ℹ️  About Us            │
│  📞 Contact             │
│  ─────────────────────  │
│  📋 My Bookings         │
│  ❤️ Saved Properties     │
│  ⚙️ Settings             │
│  ─────────────────────  │
│  🌐 العربية / English   │
│  🚪 Logout              │
└─────────────────────────┘
```

- Slides in from the right (LTR) or left (RTL)
- Background overlay: `rgba(0,0,0,0.5)`
- Animation: 250ms ease-out slide
- Close on overlay click or ✕ button
- Focus trapped within drawer when open

### Footer

```
┌──────────────────────────────────────────────────────────────────────────┐
│  [DEYAR Logo]                                                          │
│  Building Real Value                                                    │
│                                                                        │
│  Quick Links        Company          Legal              Connect        │
│  Properties         About Us         Terms & Conditions  📧 Email      │
│  Developers         Careers          Privacy Policy      📱 Phone      │
│  Search             Blog             Cookie Policy       📍 Address    │
│  Featured           FAQ                                                │
│                                                                        │
│  ─────────────────────────────────────────────────────────────────────  │
│  © 2026 DEYAR. All rights reserved.              [Twitter] [LinkedIn]  │
└──────────────────────────────────────────────────────────────────────────┘
```

| Aspect     | Detail                                              |
| ---------- | --------------------------------------------------- |
| Background | `#1A3C6E` (dark blue)                               |
| Text       | White / `rgba(255,255,255,0.7)` for secondary links |
| Columns    | 4 on desktop, 2 on tablet, 1 stacked on mobile      |
| Padding    | 64px top/bottom                                     |

## 5.5 Modals & Dialogs

| Property     | Specification                                         |
| ------------ | ----------------------------------------------------- |
| Overlay      | `rgba(0,0,0,0.5)`, click to close                     |
| Container    | White, `rounded-lg`, `shadow-xl`, max-width 560px     |
| Padding      | 24px                                                  |
| Close Button | Top-right ✕ icon, always visible                      |
| Animation    | Fade in (overlay) + scale up from 0.95 → 1.0 (200ms)  |
| Focus Trap   | Keyboard focus trapped within modal                   |
| Escape Key   | Closes modal                                          |
| Mobile       | Full-screen bottom sheet (slides up) for small modals |

### Confirmation Dialog

```
┌──────────────────────────────────────┐
│  Cancel Booking?               ✕     │
│                                      │
│  Are you sure you want to cancel     │
│  booking #DYR-20260311-A4K2?         │
│  This action cannot be undone.       │
│                                      │
│        [Keep Booking]  [Cancel]      │
└──────────────────────────────────────┘
```

## 5.6 Toast Notifications

| Property    | Specification                                                          |
| ----------- | ---------------------------------------------------------------------- |
| Position    | Top-right corner (LTR), top-left (RTL)                                 |
| Width       | 360px max                                                              |
| Duration    | 5 seconds (auto-dismiss), persistent for errors                        |
| Animation   | Slide in from right + fade, slide out                                  |
| Types       | Success (green left border), Error (red), Warning (amber), Info (blue) |
| Dismissible | Click ✕ to close early                                                 |
| Stacking    | Max 3 visible, older ones pushed down                                  |

## 5.7 Skeleton Loaders

- Displayed during data fetching (never show blank screens)
- Pulse animation: alternating `#E5E7EB` and `#F3F4F6` (1.5s cycle)
- Match the exact layout of the content they replace
- Property cards: image placeholder + 3 lines of text
- Tables: rows with block placeholders per column

## 5.8 Empty States

Every list/grid view must have a designed empty state:

| Context           | Message                                                          | Visual                       |
| ----------------- | ---------------------------------------------------------------- | ---------------------------- |
| No search results | "No properties match your filters. Try adjusting your criteria." | Illustration of empty search |
| No bookings       | "You haven't made any bookings yet. Start exploring properties!" | Illustration + CTA button    |
| No favorites      | "Save properties you love by clicking the heart icon."           | Heart illustration           |
| No notifications  | "You're all caught up! No new notifications."                    | Bell illustration            |

---

# 6. Page-by-Page Specifications

## 6.1 Home Page

### Hero Section

```
┌──────────────────────────────────────────────────────────────────────┐
│                                                                      │
│          [Full-width background image / video]                       │
│          Dark gradient overlay                                       │
│                                                                      │
│              Find Your Dream Property                                │
│              Discover residential and commercial                     │
│              properties from top developers                          │
│                                                                      │
│     ┌────────────────────────────────────────────────────────┐       │
│     │  🔍  Search by location, property, or keyword...       │       │
│     │                                                        │       │
│     │  [City ▼]  [Type ▼]  [Budget ▼]  [  Search  ]        │       │
│     └────────────────────────────────────────────────────────┘       │
│                                                                      │
│              500+ Properties   50+ Developers   10+ Cities           │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

| Aspect      | Specification                                                               |
| ----------- | --------------------------------------------------------------------------- |
| Height      | 70vh (desktop), 60vh (mobile)                                               |
| Background  | High-quality real estate image or video (max 15s loop, muted)               |
| Overlay     | `linear-gradient(180deg, rgba(26,60,110,0.7) 0%, rgba(26,60,110,0.9) 100%)` |
| Headline    | H1, 36px, white, center-aligned                                             |
| Subheadline | Body Large, `rgba(255,255,255,0.85)`                                        |
| Search Bar  | White container, rounded-lg, shadow-xl, centered                            |
| Stats       | 3 counters with animated count-up on scroll into view                       |

### Featured Properties Section

| Aspect     | Specification                                                  |
| ---------- | -------------------------------------------------------------- |
| Title      | "Featured Properties" with "View All →" link                   |
| Layout     | Horizontal scroll carousel on mobile, 3-column grid on desktop |
| Cards      | Property Card component (see 5.3)                              |
| Count      | 6–8 featured properties                                        |
| Navigation | Carousel arrows left/right (desktop), swipe (mobile)           |
| Auto-play  | No (distracting)                                               |

### Popular Locations Section

```
┌──────────────────────────────────────────────────────────────┐
│  Popular Locations                             View All →    │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │          │  │          │  │          │  │          │   │
│  │  Riyadh  │  │  Jeddah  │  │  Dammam  │  │  Mecca   │   │
│  │  120 prop │  │  85 prop  │  │  45 prop  │  │  30 prop  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└──────────────────────────────────────────────────────────────┘
```

| Aspect       | Specification                         |
| ------------ | ------------------------------------- |
| Card Style   | Image with text overlay, rounded-xl   |
| Image Ratio  | 4:3                                   |
| Overlay      | Bottom gradient for text readability  |
| Hover Effect | Image zoom 1.05x, text lifts          |
| Click Action | Navigate to `/properties?city={city}` |

### Developers Section

- Logo carousel or grid of developer logos
- Click → developer profile page
- "Trusted by leading developers" heading

### How It Works Section

```
   Step 1                Step 2                Step 3
   🔍                    🏠                    📋
   Search               Explore              Book
   Find properties     View details,        Reserve your
   by location,        images, and          unit with a
   type, budget        floor plans          few clicks
```

- 3-step horizontal layout (desktop), vertical stack (mobile)
- Icon + title + short description per step
- Numbered circles or connected dotted line

### Promotions / Banner Section

- Full-width CTA banner for any active promotion
- Background: Gold gradient or promotional image
- Text + CTA button
- Dismissible or time-limited display

### Newsletter / CTA Section

- "Stay Updated" section before footer
- Email input + subscribe button
- Privacy note: "We respect your privacy"

---

## 6.2 Property Listings Page

### Layout Structure

```
┌──────────────────────────────────────────────────────────────────────┐
│  Properties in Riyadh                    243 Results  Grid|List|Map │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  Filters: [Type ▼] [Beds ▼] [Price Range] [Area] [More ▼]  │   │
│  │  Active: Residential ✕   3+ Bedrooms ✕   [Clear All]       │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  Sort by: [Newest ▼]                                                │
│                                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ Card 1   │  │ Card 2   │  │ Card 3   │  │ Card 4   │          │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ Card 5   │  │ Card 6   │  │ Card 7   │  │ Card 8   │          │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘          │
│                                                                      │
│                    [Load More] or Pagination                         │
└──────────────────────────────────────────────────────────────────────┘
```

### Filter Panel

| Filter        | UI Control                                           | Behavior                  |
| ------------- | ---------------------------------------------------- | ------------------------- |
| Property Type | Segmented buttons (Residential / Commercial / Mixed) | Single select, toggleable |
| Unit Type     | Checkbox group                                       | Multi-select              |
| City          | Searchable dropdown                                  | Single select             |
| District      | Dependent searchable dropdown (filtered by city)     | Single select             |
| Price Range   | Dual-handle slider + manual input fields             | Min/Max                   |
| Bedrooms      | Pill buttons (Studio, 1, 2, 3, 4, 5+)                | Single select             |
| Bathrooms     | Pill buttons (1, 2, 3, 4+)                           | Single select             |
| Area Range    | Dual-handle slider + manual input (m²)               | Min/Max                   |
| Developer     | Searchable dropdown                                  | Single select             |
| Availability  | Toggle: Available Only (default: on)                 | Boolean                   |

**Filter Behavior:**

- Filters apply immediately (no "Apply" button) with URL query parameter sync
- Active filters displayed as dismissible chips below the filter bar
- "Clear All" button resets all filters
- Filter count badge on "More Filters" button
- Mobile: filters in a full-screen bottom sheet with "Apply" + "Reset" buttons
- Results count updates in real-time as filters change

### View Toggles

| View | Icon          | Layout                                       |
| ---- | ------------- | -------------------------------------------- |
| Grid | `⊞` Grid icon | Property cards in columns (responsive)       |
| List | `≡` List icon | Horizontal property cards, full width        |
| Map  | `📍` Map icon | Split view: map left (60%), list right (40%) |

### Map View

- Interactive map (Leaflet or Google Maps) with property markers
- Marker clusters for dense areas
- Marker click → popup with mini property card
- Price displayed on marker badge
- Pan/zoom to filter properties within visible bounds
- "Search this area" button appears after map movement
- Mobile: map full screen with bottom sheet list overlay

### Sorting Options

- Newest First (default)
- Price: Low to High
- Price: High to Low
- Most Popular (by views/bookings)
- Largest Area

### Pagination

- **Preferred:** "Load More" button (loads next 20)
- Alternative: Numbered pagination (1, 2, 3 ... 12)
- Results count: "Showing 1–20 of 243 properties"
- Scroll to top on page change

---

## 6.3 Property Detail Page

### Layout

```
┌──────────────────────────────────────────────────────────────────────┐
│  ← Back to Properties                              ♡ Save  ↗ Share  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                                                              │   │
│  │              Image Gallery (Main Image)                      │   │
│  │              16:9 ratio, full width                          │   │
│  │                                                              │   │
│  │  ← →                                       1 / 12           │   │
│  └──────────────────────────────────────────────────────────────┘   │
│  [thumb1] [thumb2] [thumb3] [thumb4] [+8 more]                     │
│                                                                      │
│  ┌────────────────────────────────┐  ┌─────────────────────────┐   │
│  │                                │  │  Starting from          │   │
│  │  Al Rimal Heights              │  │  450,000 SAR            │   │
│  │  by [Developer Name]           │  │                         │   │
│  │  📍 Riyadh, Al Olaya           │  │  10 units available     │   │
│  │                                │  │                         │   │
│  │  🏠 Residential · Apartment    │  │  [Book a Unit →]        │   │
│  │                                │  │  [📞 Contact Us]        │   │
│  │  ──────────────────────────    │  │                         │   │
│  │                                │  │  📅 Payment plans       │   │
│  │  Description                   │  │     available           │   │
│  │  Lorem ipsum dolor sit amet... │  │                         │   │
│  │  [Read More]                   │  └─────────────────────────┘   │
│  │                                │                                 │
│  │  ──────────────────────────    │                                 │
│  │                                │                                 │
│  │  Amenities                     │                                 │
│  │  🏊 Pool  🏋 Gym  🅿 Parking   │                                 │
│  │  🌳 Garden  🔒 Security        │                                 │
│  │                                │                                 │
│  │  ──────────────────────────    │                                 │
│  │                                │                                 │
│  │  Available Units               │                                 │
│  │  ┌─────────────────────────┐  │                                 │
│  │  │ Unit A-301  Apartment   │  │                                 │
│  │  │ 3 BR · 2 BA · 180 m²   │  │                                 │
│  │  │ Floor 3                 │  │                                 │
│  │  │ 450,000 SAR  [Book →]  │  │                                 │
│  │  └─────────────────────────┘  │                                 │
│  │  ┌─────────────────────────┐  │                                 │
│  │  │ Unit B-502  Apartment   │  │                                 │
│  │  │ 2 BR · 1 BA · 120 m²   │  │                                 │
│  │  │ Floor 5                 │  │                                 │
│  │  │ 320,000 SAR  [Book →]  │  │                                 │
│  │  └─────────────────────────┘  │                                 │
│  │                                │                                 │
│  │  ──────────────────────────    │                                 │
│  │                                │                                 │
│  │  Floor Plans                   │                                 │
│  │  [Zoomable floor plan images]  │                                 │
│  │                                │                                 │
│  │  ──────────────────────────    │                                 │
│  │                                │                                 │
│  │  Location                      │                                 │
│  │  [Embedded Map]                │                                 │
│  │                                │                                 │
│  └────────────────────────────────┘                                 │
│                                                                      │
│  Similar Properties                                                  │
│  [Card] [Card] [Card] [Card]                                        │
└──────────────────────────────────────────────────────────────────────┘
```

### Image Gallery

| Aspect            | Specification                                   |
| ----------------- | ----------------------------------------------- |
| Main Image        | 16:9 ratio, max height 500px                    |
| Thumbnails        | Horizontal strip below, 80px × 60px, scrollable |
| Navigation        | Left/right arrows + keyboard arrows             |
| Lightbox          | Click main image → fullscreen lightbox gallery  |
| Lightbox Controls | Previous/next, zoom, close (✕), image counter   |
| Swipe             | Touch swipe on mobile                           |
| Lazy Loading      | Only load visible + 1 adjacent image            |

### Sticky Sidebar (Desktop)

- Price card stays sticky while scrolling content
- Becomes unsticky when user scrolls past the units section
- On mobile: transforms into a sticky bottom bar with price + "Book Now" CTA

### Unit List

| Aspect       | Specification                                            |
| ------------ | -------------------------------------------------------- |
| Layout       | Expandable accordion rows or card list                   |
| Unit Info    | Type, bedrooms, bathrooms, area, floor, price            |
| Status Badge | Available (green), Reserved (amber), Sold (red/disabled) |
| Book CTA     | "Book This Unit" button per available unit               |
| Floor Plan   | Expandable section or lightbox view                      |
| Click        | Opens unit detail or starts booking flow                 |

### Amenities Display

- Icon + label grid layout
- 3 columns on desktop, 2 on mobile
- Common amenities: Pool, Gym, Parking, Garden, Security, Playground, Mosque, Elevator, Balcony, Central AC, Smart Home

### Share Functionality

- Share button opens a dropdown/modal with:
  - Copy link (with toast confirmation)
  - WhatsApp share
  - Twitter/X share
  - Facebook share
  - Email share

---

## 6.4 Booking Flow

### Step-by-Step Wizard

The booking process follows a **4-step wizard** with a progress indicator:

```
  ① Select Unit  →  ② Your Details  →  ③ Review  →  ④ Confirmation
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Step 1 — Unit Selection (if not pre-selected)

- Property summary at top
- List of available units with radio selection
- Key info per unit: type, bedrooms, area, floor, price
- "Continue" button (disabled until unit selected)

### Step 2 — Personal Information

```
┌──────────────────────────────────────────────────────────────────────┐
│  Your Details                                    Step 2 of 4         │
│                                                                      │
│  Full Name *                                                         │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  Ahmed Al-Rashid                                             │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  Email Address *                                                     │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  ahmed@email.com                                              │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  Phone Number *                                                      │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  +966 5XX XXX XXXX                                            │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  Notes (Optional)                                                    │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  Any special requests...                                      │   │
│  │                                                                │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
│                          [← Back]  [Continue →]                      │
└──────────────────────────────────────────────────────────────────────┘
```

- Pre-fill from user profile if logged in
- Real-time inline validation
- Phone with country code selector (default: +966)
- Required fields marked with \*

### Step 3 — Review Booking

```
┌──────────────────────────────────────────────────────────────────────┐
│  Review Your Booking                             Step 3 of 4         │
│                                                                      │
│  Property    Al Rimal Heights                                        │
│  Unit        A-301 · Apartment                                       │
│  Details     3 Bedrooms · 2 Bathrooms · 180 m²                      │
│  Floor       3rd Floor                                               │
│  Price       450,000 SAR                                             │
│  ─────────────────────────────────────────────────────────────────   │
│  Name        Ahmed Al-Rashid                                         │
│  Email       ahmed@email.com                                         │
│  Phone       +966 5XX XXX XXXX                                       │
│  Notes       —                                                       │
│  ─────────────────────────────────────────────────────────────────   │
│                                                                      │
│  ☐ I agree to the Terms and Conditions *                             │
│                                                                      │
│                          [← Back]  [Confirm Booking]                 │
└──────────────────────────────────────────────────────────────────────┘
```

- All entered data displayed for verification
- "Edit" links next to each section for quick changes
- Terms & Conditions checkbox required
- "Confirm Booking" is the primary gold CTA
- Button shows loading spinner on submit

### Step 4 — Confirmation

```
┌──────────────────────────────────────────────────────────────────────┐
│                                                                      │
│                         ✓                                            │
│                                                                      │
│              Booking Submitted Successfully!                         │
│                                                                      │
│              Your booking reference:                                 │
│              DYR-20260311-A4K2                                       │
│                                                                      │
│              Our team will review and confirm your                    │
│              booking within 24 hours. You'll receive                  │
│              a confirmation email shortly.                            │
│                                                                      │
│              [View My Bookings]    [Browse More Properties]          │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

- Success checkmark animation (Lottie or CSS)
- Booking reference prominently displayed
- Email confirmation note
- Two CTAs: view bookings or continue browsing
- Confetti animation (subtle, optional)

---

## 6.5 Authentication Pages

### Login Page

```
┌──────────────────────────────────────────────────────────────────────┐
│                                                                      │
│        ┌──────────────────────────────────┐                         │
│        │                                  │                         │
│        │  [DEYAR Logo]                    │                         │
│        │                                  │                         │
│        │  Welcome Back                    │                         │
│        │  Sign in to your account         │                         │
│        │                                  │                         │
│        │  Email                           │                         │
│        │  ┌──────────────────────────┐   │                         │
│        │  │                          │   │                         │
│        │  └──────────────────────────┘   │                         │
│        │                                  │                         │
│        │  Password                        │                         │
│        │  ┌──────────────────────────┐   │                         │
│        │  │                      👁   │   │                         │
│        │  └──────────────────────────┘   │                         │
│        │           Forgot Password? →     │                         │
│        │                                  │                         │
│        │  [      Sign In      ]           │                         │
│        │                                  │                         │
│        │  Don't have an account?          │                         │
│        │  Register →                      │                         │
│        │                                  │                         │
│        └──────────────────────────────────┘                         │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

| Aspect          | Specification                                                    |
| --------------- | ---------------------------------------------------------------- |
| Layout          | Centered card (max-width 440px) on gradient background           |
| Background      | Subtle real estate image with blue overlay, or solid `#F3F4F6`   |
| Password Toggle | Eye icon to show/hide password                                   |
| Validation      | Inline error below fields, general error as alert box above form |
| Remember Me     | Optional checkbox                                                |
| Redirect        | After login, redirect to previous page or dashboard              |

### Registration Page

- Same layout as login
- Fields: First Name, Last Name, Email, Phone, Password, Confirm Password
- Password strength indicator (weak/medium/strong) with color bar
- Terms & Conditions checkbox with link
- "Already have an account? Sign In →" link

### Forgot Password Page

- Email input only
- "Send Reset Link" button
- Success message: "Check your email for reset instructions"
- "Back to Login" link

---

## 6.6 User Dashboard

### Layout

```
┌──────────────────────────────────────────────────────────────────────┐
│  [Header]                                                            │
├──────────────┬───────────────────────────────────────────────────────┤
│              │                                                       │
│  Dashboard   │  Welcome back, Ahmed                                  │
│  ──────────  │                                                       │
│  📋 Bookings │  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  ❤ Favorites │  │ Active   │  │ Completed│  │ Saved    │          │
│  👤 Profile  │  │ Bookings │  │ Bookings │  │ Properties│          │
│  🔔 Notif.   │  │    3     │  │    7     │  │    12    │          │
│              │  └──────────┘  └──────────┘  └──────────┘          │
│              │                                                       │
│              │  Recent Bookings                                      │
│              │  ┌─────────────────────────────────────────┐         │
│              │  │  [Booking Card 1]                       │         │
│              │  │  [Booking Card 2]                       │         │
│              │  │  [Booking Card 3]                       │         │
│              │  └─────────────────────────────────────────┘         │
│              │                                                       │
└──────────────┴───────────────────────────────────────────────────────┘
```

| Aspect            | Specification                                                          |
| ----------------- | ---------------------------------------------------------------------- |
| Sidebar           | 240px width on desktop, hidden on mobile (bottom tab bar instead)      |
| Mobile Navigation | Bottom tab bar with icons: Bookings, Favorites, Profile, Notifications |
| Active Tab        | Highlighted with `#1A3C6E` background or left border accent            |

### Bookings Tab

- Tabs: All / Pending / Confirmed / Cancelled / Completed
- Booking cards with status badge, property info, date, reference number
- "View Details" expands inline or navigates to detail view
- "Cancel Booking" action with confirmation dialog
- Empty state when no bookings

### Favorites Tab

- Grid of saved property cards (same as listing cards)
- Remove favorite (heart toggle)
- Sort by: Date Added / Price

### Profile Tab

- Avatar upload (click to change)
- Editable fields: name, email, phone
- Change password section (collapsible)
- "Save Changes" button
- "Delete Account" dangerous action (at bottom, with confirmation)

### Notifications Tab

- Chronological list of notifications
- Unread highlighted with blue left border or background tint
- "Mark all as read" button
- Click notification → navigate to relevant booking/page
- Notification types distinguished by icon: booking (📋), system (⚙️), promotion (🎁)

---

## 6.7 Content Pages

### About Us

- Hero image with overlay text
- Mission / Vision blocks
- Team section (optional for Phase 1)
- Statistics counters
- CTA: "Explore Properties"

### Contact Us

```
┌──────────────────────────────────────────────────────────────────────┐
│  Get in Touch                                                        │
│                                                                      │
│  ┌────────────────────────┐  ┌────────────────────────────────────┐ │
│  │  Contact Form           │  │  Contact Information              │ │
│  │                         │  │                                    │ │
│  │  Name                   │  │  📧 info@deyar.com                │ │
│  │  ┌────────────────┐    │  │  📞 +966 XX XXX XXXX              │ │
│  │  └────────────────┘    │  │  📍 Riyadh, Saudi Arabia          │ │
│  │  Email                  │  │                                    │ │
│  │  ┌────────────────┐    │  │  Office Hours:                     │ │
│  │  └────────────────┘    │  │  Sun–Thu: 9 AM – 6 PM             │ │
│  │  Subject                │  │                                    │ │
│  │  ┌────────────────┐    │  │  Follow Us:                       │ │
│  │  └────────────────┘    │  │  [Twitter] [LinkedIn] [Instagram] │ │
│  │  Message                │  │                                    │ │
│  │  ┌────────────────┐    │  └────────────────────────────────────┘ │
│  │  │                │    │                                         │
│  │  └────────────────┘    │  ┌────────────────────────────────────┐ │
│  │                         │  │                                    │ │
│  │  [Send Message]         │  │  [Embedded Google Map]             │ │
│  │                         │  │                                    │ │
│  └────────────────────────┘  └────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
```

### FAQ Page

- Accordion-style expandable questions
- Grouped by category (General, Booking, Payment, Account)
- Search/filter bar at top
- "Still have questions? Contact Us" CTA at bottom

### Terms & Conditions / Privacy Policy

- Clean typography-focused layout
- Table of contents sidebar (desktop) with scroll-spy
- Back to top floating button
- Last updated date

---

# 7. Admin Dashboard UI

## 7.1 Layout Structure

```
┌──────────────────────────────────────────────────────────────────────┐
│  [DEYAR Admin]      🔍 Search...         🔔 3    👤 Admin ▼        │
├──────────┬───────────────────────────────────────────────────────────┤
│          │                                                           │
│  📊      │  Content Area                                             │
│ Dashboard│                                                           │
│          │                                                           │
│  👥      │                                                           │
│  Users   │                                                           │
│          │                                                           │
│  🏗️      │                                                           │
│ Properties│                                                          │
│          │                                                           │
│  📋      │                                                           │
│ Bookings │                                                           │
│          │                                                           │
│  🏢      │                                                           │
│ Developers│                                                          │
│          │                                                           │
│  📄      │                                                           │
│  Pages   │                                                           │
│          │                                                           │
│  📈      │                                                           │
│ Analytics│                                                           │
│          │                                                           │
│  ⚙️      │                                                           │
│ Settings │                                                           │
│          │                                                           │
│          │                                                           │
└──────────┴───────────────────────────────────────────────────────────┘
```

| Aspect       | Specification                                         |
| ------------ | ----------------------------------------------------- |
| Sidebar      | 260px collapsed to 64px (icon-only), toggle button    |
| Header       | 64px height, sticky                                   |
| Content Area | Padding: 24px, max-width: none (fluid)                |
| Theme        | Material UI default with DEYAR primary color override |
| Dark Mode    | Optional toggle (Phase 2)                             |

## 7.2 Dashboard Overview Page

### KPI Cards (Top Row)

```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ Total Users  │  │ Active       │  │ Pending      │  │ Total        │
│              │  │ Listings     │  │ Bookings     │  │ Bookings     │
│   1,245      │  │    342       │  │     18       │  │    856       │
│   ↑ 12%      │  │   ↑ 5%      │  │   ↓ 3%      │  │   ↑ 8%      │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
```

- Growth percentage in green (↑) or red (↓) with arrow
- Icon per card (users, building, clipboard, chart)
- Click card → navigate to relevant management page

### Charts Section

| Chart              | Type                             | Size       |
| ------------------ | -------------------------------- | ---------- |
| Booking Trends     | Line chart (30/60/90 day toggle) | Half width |
| Popular Properties | Horizontal bar chart (top 10)    | Half width |
| User Growth        | Line chart (monthly)             | Half width |
| Revenue by City    | Donut chart                      | Half width |

### Recent Activity Table

| Column    | Description                         |
| --------- | ----------------------------------- |
| Reference | Booking reference (linked)          |
| Customer  | Name + avatar                       |
| Property  | Property name (linked)              |
| Unit      | Unit number                         |
| Status    | Badge (Pending/Confirmed/Cancelled) |
| Date      | Relative time ("2 hours ago")       |
| Action    | View button                         |

## 7.3 Data Tables (All Management Pages)

### Standard Features

| Feature       | Specification                                         |
| ------------- | ----------------------------------------------------- |
| Search        | Real-time text search across visible columns          |
| Filters       | Dropdowns above table for status, type, date range    |
| Sorting       | Click column header to sort (asc/desc indicator)      |
| Pagination    | 10/25/50/100 rows per page selector + page navigation |
| Row Selection | Checkbox for bulk actions                             |
| Bulk Actions  | Delete, export, status change                         |
| Row Actions   | Icon buttons: view, edit, delete                      |
| Empty State   | "No records found" with illustration                  |
| Loading       | Skeleton rows during data fetch                       |

### Column Density

- Comfortable (default): 52px row height
- Compact: 40px row height (toggle option)

## 7.4 Admin Forms

### Property Creation/Edit Form

- Tabbed form: General Info → Media → Units → Amenities → Settings
- Auto-save draft every 30 seconds
- Image upload with drag-and-drop reordering
- Rich text editor for descriptions (Arabic + English)
- Slug auto-generation from title (editable)
- Preview button → opens property page in new tab
- "Save as Draft" and "Publish" as separate actions

### Booking Status Update

- Status dropdown with visual badge preview
- Admin notes text area
- History/timeline of status changes
- "Send notification to customer" checkbox (default: checked)

## 7.5 Admin Notifications

- Bell icon in header with unread count badge
- Dropdown panel showing recent notifications
- "View All" link to full notifications page
- Real-time updates for new bookings (polling or WebSocket)

---

# 8. Interaction Patterns & Micro-interactions

## 8.1 Animations

| Interaction        | Animation                                     | Duration        |
| ------------------ | --------------------------------------------- | --------------- |
| Page transitions   | Fade in                                       | 200ms           |
| Card hover         | Lift (translateY -2px) + shadow increase      | 200ms           |
| Image hover (card) | Scale 1.05 within overflow:hidden container   | 300ms           |
| Button click       | Scale 0.98 → 1.0                              | 100ms           |
| Modal open         | Overlay fade + content scale 0.95 → 1.0       | 200ms           |
| Modal close        | Reverse of open                               | 150ms           |
| Drawer open/close  | Slide from edge                               | 250ms ease-out  |
| Toast appear       | Slide in from right + fade                    | 200ms           |
| Toast dismiss      | Slide out + fade                              | 150ms           |
| Accordion expand   | Height auto with ease                         | 200ms           |
| Favorite toggle    | Heart scale pulse 1.0 → 1.3 → 1.0, color fill | 300ms           |
| Loading spinner    | Continuous rotation                           | 800ms per cycle |
| Skeleton pulse     | Opacity 0.6 → 1.0 → 0.6                       | 1.5s            |
| Counter count-up   | Numeric increment from 0 to value             | 1.5s ease-out   |
| Success checkmark  | Draw SVG path animation                       | 600ms           |
| Progress bar       | Width transition                              | 300ms           |

## 8.2 Loading States

| State                       | Pattern                                          |
| --------------------------- | ------------------------------------------------ |
| Initial page load           | Skeleton loader matching layout                  |
| Data fetching (table/list)  | Skeleton rows                                    |
| Button action (form submit) | Button text replaced with spinner, disabled      |
| Image loading               | Blurred placeholder (LQIP) → sharp image fade-in |
| Search results              | Skeleton cards + "Searching..." label            |
| Infinite scroll             | Spinner at bottom of list                        |
| Full page (auth redirect)   | Centered spinner with DEYAR logo                 |

## 8.3 Error States

| Scenario              | Handling                                                                  |
| --------------------- | ------------------------------------------------------------------------- |
| Form validation error | Red border on field, error message below, scroll to first error           |
| API error (4xx)       | Toast notification with user-friendly message                             |
| API error (5xx)       | Full-page error with "Try Again" button and support contact               |
| Network offline       | Global banner at top: "You're offline. Some features may be unavailable." |
| 404 Not Found         | Custom page with illustration: "Property not found" + search CTA          |
| Session expired       | Modal: "Your session has expired. Please log in again."                   |

## 8.4 Success Feedback

| Action                        | Feedback                                        |
| ----------------------------- | ----------------------------------------------- |
| Booking submitted             | Success page (Step 4) + email confirmation note |
| Property saved to favorites   | Heart fills + toast "Property saved!"           |
| Profile updated               | Toast "Profile updated successfully"            |
| Password changed              | Toast + forced re-login                         |
| Admin: Property published     | Toast "Property published and now live"         |
| Admin: Booking status updated | Toast + status badge updates instantly          |

---

# 9. Accessibility Requirements (WCAG 2.1 AA)

## 9.1 Standards Compliance

| Requirement              | Specification                                                                |
| ------------------------ | ---------------------------------------------------------------------------- |
| **Color Contrast**       | Minimum 4.5:1 for normal text, 3:1 for large text (18px+)                    |
| **Focus Indicators**     | Visible 2px ring on all interactive elements (`outline-offset: 2px`)         |
| **Keyboard Navigation**  | All functionality operable via keyboard (Tab, Enter, Space, Escape, Arrows)  |
| **Skip Links**           | "Skip to main content" link visible on focus                                 |
| **Alt Text**             | All property images have descriptive alt attributes                          |
| **ARIA Labels**          | Icon-only buttons, custom controls, and dynamic content use appropriate ARIA |
| **Form Labels**          | Every input has an associated `<label>` element                              |
| **Error Identification** | Errors described in text, not just color                                     |
| **Screen Reader**        | Semantic HTML (landmarks, headings hierarchy, lists)                         |
| **Reduced Motion**       | Respect `prefers-reduced-motion` media query — disable animations            |
| **Touch Targets**        | Minimum 44px × 44px for all interactive elements on mobile                   |
| **Zoom**                 | Content readable at 200% zoom without horizontal scrolling                   |
| **Language**             | `lang` attribute set on `<html>` and changed for mixed-language content      |
| **Focus Trap**           | Focus trapped in modals/drawers when open                                    |

## 9.2 Testing Tools

- axe DevTools (automated)
- Lighthouse Accessibility audit
- Screen reader testing (NVDA, VoiceOver)
- Keyboard-only navigation walkthrough

---

# 10. Internationalization (i18n) & RTL

## 10.1 Language Toggle

| Aspect      | Specification                            |
| ----------- | ---------------------------------------- |
| Placement   | Header (desktop), drawer (mobile)        |
| Format      | "AR / EN" text or flag icons: 🇸🇦 / 🇬🇧    |
| Persistence | Stored in cookie/localStorage + URL path |
| Default     | Arabic (RTL)                             |

## 10.2 RTL Layout Considerations

| Element             | LTR                             | RTL                              |
| ------------------- | ------------------------------- | -------------------------------- |
| Text alignment      | Left                            | Right                            |
| Navigation          | Left → right                    | Right → left                     |
| Icons (directional) | → arrow points right            | ← arrow points left              |
| Sidebar             | Left side                       | Right side                       |
| Drawer              | Slides from right               | Slides from left                 |
| Breadcrumbs         | Home > Properties > Detail      | Home < Properties < Detail       |
| Number display      | Left-aligned                    | Left-aligned (numbers stay LTR)  |
| Charts              | Labels left-aligned             | Labels right-aligned             |
| Form layout         | Label above, field left-aligned | Label above, field right-aligned |
| Back button         | ← Back                          | Back →                           |
| Progress bar        | Left to right                   | Right to left                    |
| Card image          | Left or top                     | Right or top                     |

## 10.3 Content Rules

- All static UI text must have Arabic and English translations
- Property data served in both languages from the API
- Date format: `DD/MM/YYYY` (Arabic), `MMM DD, YYYY` (English)
- Number format: `,` for thousands separator in both languages
- Currency: `SAR` (English), `ر.س` (Arabic)
- Phone numbers always displayed LTR

---

# 11. Performance UX Targets

| Metric                         | Target                   | Impact                       |
| ------------------------------ | ------------------------ | ---------------------------- |
| First Contentful Paint (FCP)   | < 1.5s                   | User sees content quickly    |
| Largest Contentful Paint (LCP) | < 2.5s                   | Main image/content visible   |
| Cumulative Layout Shift (CLS)  | < 0.1                    | No jarring layout shifts     |
| First Input Delay (FID)        | < 100ms                  | Instant interaction response |
| Time to Interactive (TTI)      | < 3.5s                   | Page fully usable            |
| Image lazy loading             | Below fold only          | Reduce initial payload       |
| Skeleton loaders               | All dynamic content      | No blank screens             |
| Optimistic UI                  | Favorites, notifications | Instant perceived response   |

---

# 12. Design Deliverables Checklist

## 12.1 Figma Deliverables

| Deliverable            | Description                                         |
| ---------------------- | --------------------------------------------------- |
| **Design System File** | Colors, typography, spacing, components, icons      |
| **Customer Website**   | All pages in mobile + desktop (AR + EN)             |
| **Admin Dashboard**    | All pages in desktop view                           |
| **Component Library**  | All reusable components with states/variants        |
| **Prototype**          | Interactive prototype for key flows (search → book) |
| **Handoff Specs**      | Developer-ready specs with measurements and assets  |

## 12.2 Design Phases

| Phase         | Deliverables                                                       |
| ------------- | ------------------------------------------------------------------ |
| Phase 1 (MVP) | Home, Listings, Detail, Booking Flow, Auth, Dashboard, Admin Core  |
| Phase 2       | Advanced Filters UI, Comparison View, Enhanced Analytics Charts    |
| Phase 3       | Full AR/EN All Pages, Refined Microinteractions, Dark Mode (Admin) |

## 12.3 Asset Requirements

| Asset                                | Format                       | Delivery                        |
| ------------------------------------ | ---------------------------- | ------------------------------- |
| Logo (all variants)                  | SVG + PNG (@1x, @2x, @3x)    | Export from Figma               |
| Icons                                | SVG (Lucide library)         | npm package                     |
| Illustrations (empty states, errors) | SVG                          | Custom or library (unDraw)      |
| Property placeholder image           | JPEG + WebP                  | Static asset                    |
| Email templates                      | HTML                         | React Email or MJML             |
| Favicon bundle                       | ICO, PNG (16/32/180/192/512) | Generated via favicon generator |
| Open Graph images                    | PNG (1200 × 630)             | Per-page dynamic or static      |

---

# 13. User Flows

## 13.1 Property Discovery Flow

```
Home Page
  │
  ├─ Search bar → Enter query → Results page (filtered)
  │                                     │
  │                                     ├─ Apply filters → Updated results
  │                                     ├─ Toggle view (grid/list/map)
  │                                     └─ Click property card
  │                                              │
  ├─ Featured section → Click card ──────────────┤
  │                                              │
  └─ Popular location → City results ────────────┤
                                                  │
                                                  ▼
                                         Property Detail Page
                                                  │
                                         ├─ Browse images (gallery)
                                         ├─ View amenities
                                         ├─ View available units
                                         ├─ Check floor plans
                                         ├─ View on map
                                         ├─ Save to favorites (♡)
                                         ├─ Share property
                                         └─ Book a unit →
                                                  │
                                                  ▼
                                           Booking Flow
```

## 13.2 Booking Flow

```
Select Unit (Step 1)
  │
  ├─ Not logged in → Redirect to login → Return to booking
  │
  └─ Logged in
       │
       ▼
Enter Details (Step 2)
  │ Pre-filled from profile
  │ Inline validation
  │
  ▼
Review Booking (Step 3)
  │ All info displayed
  │ Agree to terms
  │
  ▼
Confirm → API call
  │
  ├─ Success → Confirmation page (Step 4)
  │             │
  │             ├─ Email sent
  │             ├─ View in dashboard
  │             └─ Browse more
  │
  └─ Error → Error toast  → Stay on Step 3
              (unit no longer available → redirect to property page)
```

## 13.3 Admin Booking Management Flow

```
Dashboard (see pending count)
  │
  ▼
Bookings List → Filter by "Pending"
  │
  ▼
Click booking → Booking Detail
  │
  ├─ Review customer info
  ├─ Review unit/property
  │
  ├─ [Confirm] → Status: Confirmed → Email to customer
  ├─ [Cancel]  → Reason required → Status: Cancelled → Email to customer
  └─ [Add Notes] → Internal notes saved
```

---

# 14. Acceptance Criteria (UI/UX)

| #   | Criteria                                                                        | Validation Method                   |
| --- | ------------------------------------------------------------------------------- | ----------------------------------- |
| 1   | All pages render correctly on Chrome, Firefox, Safari, Edge (latest 2 versions) | Cross-browser testing               |
| 2   | Fully responsive across mobile (375px+), tablet (768px+), desktop (1024px+)     | Device testing + Chrome DevTools    |
| 3   | Arabic (RTL) and English (LTR) layouts correct with no visual breaking          | Manual inspection in both languages |
| 4   | All interactive elements have visible focus indicators                          | Keyboard-only navigation test       |
| 5   | Color contrast meets WCAG 2.1 AA (4.5:1 text, 3:1 large text)                   | axe DevTools audit                  |
| 6   | All images have alt text; icon buttons have aria-labels                         | Automated accessibility scan        |
| 7   | Skeleton loaders shown during all data fetching states                          | Manual testing                      |
| 8   | Empty states designed for all list/grid views                                   | Visual inspection                   |
| 9   | Error messages are clear, actionable, and user-friendly                         | UX review                           |
| 10  | Booking flow completable in ≤ 4 steps with no confusion                         | User testing (task completion)      |
| 11  | Property search returns results with ≤ 2 interactions (type + click)            | UX review                           |
| 12  | Page load perceived as fast (skeleton + progressive loading)                    | Lighthouse audit (LCP < 2.5s)       |
| 13  | All animations respect `prefers-reduced-motion` setting                         | System setting toggle test          |
| 14  | Touch targets ≥ 44px × 44px on mobile                                           | Manual measurement                  |
| 15  | Admin dashboard is usable without training (self-explanatory navigation)        | Usability test                      |
| 16  | Consistent spacing, typography, and color usage across all pages                | Design system audit                 |
| 17  | Image gallery supports swipe (mobile), keyboard (desktop), and mouse navigation | Interaction testing                 |
| 18  | Form validation provides inline real-time feedback                              | Form submission testing             |
| 19  | Notifications are visible and actionable within 2 clicks                        | Navigation test                     |
| 20  | Design system components documented with all states/variants                    | Component library review            |

---

_End of UI/UX Requirements Document_
