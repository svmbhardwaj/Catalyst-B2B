import { z } from "zod";

export const NewsletterSchema = z.object({
  email: z
    .string()
    .email("Please provide a valid email address")
    .min(1, "Email is required")
    .max(200, "Email cannot exceed 200 characters")
    .trim()
    .toLowerCase(),
  name: z
    .string()
    .max(100, "Name cannot exceed 100 characters")
    .optional()
    .default(""),
});

export type NewsletterFormData = z.infer<typeof NewsletterSchema>;
