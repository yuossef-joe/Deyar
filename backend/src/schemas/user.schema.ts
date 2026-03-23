import { z } from "zod";

const egyptianPhone = z
  .string()
  .regex(/^\+20[0-9]{10}$/, "Invalid Egyptian phone number");

export const updateProfileSchema = z.object({
  firstName: z.string().min(2).max(50).optional(),
  lastName: z.string().min(2).max(50).optional(),
  phone: egyptianPhone.optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
