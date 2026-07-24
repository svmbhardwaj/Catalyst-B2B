import { z } from "zod/v4";

export const DemoSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(100, "First name cannot exceed 100 characters")
    .trim(),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(100, "Last name cannot exceed 100 characters")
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
  jobTitle: z
    .string()
    .min(1, "Job title is required")
    .max(100, "Job title cannot exceed 100 characters")
    .trim(),
  phone: z
    .string()
    .max(30, "Phone cannot exceed 30 characters")
    .trim()
    .optional()
    .or(z.literal("")),
  companySize: z.enum(["1-10", "11-50", "51-200", "201-1000", "1001-5000", "5000+"], {
    message: "Please select your company size",
  }),
  useCase: z.enum(
    [
      "employee-onboarding",
      "compliance-training",
      "leadership-development",
      "skills-upskilling",
      "customer-training",
      "other",
    ],
    {
      message: "Please select your primary use case",
    }
  ),
  message: z
    .string()
    .max(2000, "Message cannot exceed 2000 characters")
    .trim()
    .optional()
    .or(z.literal("")),
  consented: z.boolean().refine((val) => val === true, {
    message: "You must agree to be contacted to submit this form",
  }),
});

export type DemoFormData = z.infer<typeof DemoSchema>;
