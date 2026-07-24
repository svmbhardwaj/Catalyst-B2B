import { z } from "zod";

export const ContactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters")
    .trim(),
  email: z
    .string()
    .email("Please provide a valid email address")
    .min(1, "Email is required")
    .max(200, "Email cannot exceed 200 characters")
    .trim()
    .toLowerCase(),
  company: z
    .string()
    .min(1, "Company is required")
    .max(200, "Company cannot exceed 200 characters")
    .trim(),
  phone: z
    .string()
    .max(20, "Phone number cannot exceed 20 characters")
    .optional()
    .default(""),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message cannot exceed 2000 characters")
    .trim(),
});

export type ContactFormData = z.infer<typeof ContactSchema>;
