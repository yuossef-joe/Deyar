import { z } from "zod";

export const createPageSchema = z.object({
  slug: z.enum(["about", "faq", "terms", "privacy"]),
  title: z.string().min(2).max(200),
  titleAr: z.string().min(2).max(200),
  content: z.string().min(10),
  contentAr: z.string().min(10),
  isPublished: z.boolean().default(false),
});

export const updatePageSchema = createPageSchema.partial().omit({ slug: true });

export type CreatePageInput = z.infer<typeof createPageSchema>;
export type UpdatePageInput = z.infer<typeof updatePageSchema>;
