import { z } from "zod";

// ─── Public Query Schema ────────────────────────────────────────────────────

export const propertyQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(12),
  sort: z
    .enum(["newest", "price-asc", "price-desc", "area-desc"])
    .default("newest"),
  type: z.string().optional(),
  city: z.string().optional(),
  district: z.string().optional(),
  developerId: z.string().uuid().optional(),
  minPrice: z.coerce.number().positive().optional(),
  maxPrice: z.coerce.number().positive().optional(),
  bedrooms: z.coerce.number().int().nonnegative().optional(),
  bathrooms: z.coerce.number().int().nonnegative().optional(),
  minArea: z.coerce.number().positive().optional(),
  maxArea: z.coerce.number().positive().optional(),
});

// ─── Admin Create / Update Schema ──────────────────────────────────────────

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
  amenities: z.array(z.string()).default([]),
  developerId: z.string().uuid(),
  locationId: z.string().uuid(),
});

export const updatePropertySchema = createPropertySchema.partial();

// ─── Unit Schemas ────────────────────────────────────────────────────────────

export const createUnitSchema = z.object({
  unitIdentifier: z.string().min(1).max(50),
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
  bedrooms: z.coerce.number().int().nonnegative().optional(),
  bathrooms: z.coerce.number().int().nonnegative().optional(),
  floor: z.coerce.number().int().optional(),
  floorPlanUrl: z.string().url().optional(),
  paymentPlan: z.record(z.unknown()).optional(),
});

export const updateUnitSchema = createUnitSchema.partial();

export type PropertyQueryInput = z.infer<typeof propertyQuerySchema>;
export type CreatePropertyInput = z.infer<typeof createPropertySchema>;
export type UpdatePropertyInput = z.infer<typeof updatePropertySchema>;
export type CreateUnitInput = z.infer<typeof createUnitSchema>;
export type UpdateUnitInput = z.infer<typeof updateUnitSchema>;
