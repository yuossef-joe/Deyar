// ==========================================
// DEYAR — Constants
// ==========================================

export const SITE_NAME = "DEYAR";
export const SITE_DESCRIPTION =
  "Building Real Value — Egypt's Premier Real Estate Brokerage Platform";

export const DEFAULT_LOCALE = "ar";
export const SUPPORTED_LOCALES = ["ar", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_CURRENCY = "EGP";

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
} as const;

export const PROPERTY_TYPES = [
  { value: "residential", labelEn: "Residential", labelAr: "سكني" },
  { value: "commercial", labelEn: "Commercial", labelAr: "تجاري" },
  { value: "mixed", labelEn: "Mixed Use", labelAr: "متعدد الاستخدامات" },
] as const;

export const UNIT_TYPES = [
  { value: "apartment", labelEn: "Apartment", labelAr: "شقة" },
  { value: "villa", labelEn: "Villa", labelAr: "فيلا" },
  { value: "office", labelEn: "Office", labelAr: "مكتب" },
  { value: "shop", labelEn: "Shop", labelAr: "محل" },
  { value: "studio", labelEn: "Studio", labelAr: "استوديو" },
  { value: "duplex", labelEn: "Duplex", labelAr: "دوبلكس" },
  { value: "penthouse", labelEn: "Penthouse", labelAr: "بنتهاوس" },
  { value: "townhouse", labelEn: "Townhouse", labelAr: "تاون هاوس" },
] as const;

export const BOOKING_STATUSES = [
  { value: "pending", labelEn: "Pending", labelAr: "قيد الانتظار" },
  { value: "confirmed", labelEn: "Confirmed", labelAr: "مؤكد" },
  { value: "cancelled", labelEn: "Cancelled", labelAr: "ملغى" },
  { value: "completed", labelEn: "Completed", labelAr: "مكتمل" },
] as const;

export const BEDROOM_OPTIONS = [
  { value: 1, label: "1" },
  { value: 2, label: "2" },
  { value: 3, label: "3" },
  { value: 4, label: "4" },
  { value: 5, label: "5+" },
] as const;

export const SORT_OPTIONS = [
  {
    value: "price_asc",
    labelEn: "Price: Low to High",
    labelAr: "السعر: من الأقل للأعلى",
  },
  {
    value: "price_desc",
    labelEn: "Price: High to Low",
    labelAr: "السعر: من الأعلى للأقل",
  },
  { value: "newest", labelEn: "Newest First", labelAr: "الأحدث أولاً" },
  {
    value: "area_asc",
    labelEn: "Area: Small to Large",
    labelAr: "المساحة: من الأصغر للأكبر",
  },
  {
    value: "area_desc",
    labelEn: "Area: Large to Small",
    labelAr: "المساحة: من الأكبر للأصغر",
  },
] as const;

export const NAVIGATION_LINKS = {
  main: [
    { href: "/properties", labelEn: "Properties", labelAr: "العقارات" },
    { href: "/developers", labelEn: "Developers", labelAr: "المطورين" },
    { href: "/search", labelEn: "Search", labelAr: "بحث" },
    { href: "/about", labelEn: "About", labelAr: "من نحن" },
    { href: "/contact", labelEn: "Contact", labelAr: "اتصل بنا" },
  ],
  dashboard: [
    { href: "/dashboard", labelEn: "Dashboard", labelAr: "لوحة التحكم" },
    { href: "/dashboard/bookings", labelEn: "My Bookings", labelAr: "حجوزاتي" },
    { href: "/dashboard/favorites", labelEn: "Favorites", labelAr: "المفضلة" },
    { href: "/dashboard/profile", labelEn: "Profile", labelAr: "الملف الشخصي" },
  ],
  footer: [
    { href: "/about", labelEn: "About Us", labelAr: "من نحن" },
    { href: "/contact", labelEn: "Contact Us", labelAr: "اتصل بنا" },
    { href: "/faq", labelEn: "FAQ", labelAr: "الأسئلة الشائعة" },
    {
      href: "/terms",
      labelEn: "Terms & Conditions",
      labelAr: "الشروط والأحكام",
    },
    { href: "/privacy", labelEn: "Privacy Policy", labelAr: "سياسة الخصوصية" },
  ],
} as const;
