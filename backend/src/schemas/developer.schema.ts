import { z } from "zod";

export const createDeveloperSchema = z.object({
  name: z.string().min(2).max(100),
  nameAr: z.string().min(2).max(100),
  description: z.string().min(10).optional(),
  descriptionAr: z.string().min(10).optional(),
  logoUrl: z.string().url().optional(),
  contactInfo: z.record(z.unknown()).optional(),
});

export const updateDeveloperSchema = createDeveloperSchema.partial();

export type CreateDeveloperInput = z.infer<typeof createDeveloperSchema>;
export type UpdateDeveloperInput = z.infer<typeof updateDeveloperSchema>;
