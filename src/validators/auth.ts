import { z } from "zod/v4"; // Zod v4 import path

// ─── Register ──────────────────────────────────────────

export const RegisterSchema = z.object({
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
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password cannot exceed 128 characters"),
  confirmPassword: z.string(),
  company: z
    .string()
    .max(200, "Company cannot exceed 200 characters")
    .trim()
    .optional(),
  jobTitle: z
    .string()
    .max(100, "Job title cannot exceed 100 characters")
    .trim()
    .optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type RegisterFormData = z.infer<typeof RegisterSchema>;

// ─── Login ─────────────────────────────────────────────

export const LoginSchema = z.object({
  email: z
    .string()
    .email("Please provide a valid email address")
    .min(1, "Email is required")
    .trim()
    .toLowerCase(),
  password: z
    .string()
    .min(1, "Password is required"),
  rememberMe: z.boolean().optional().default(false),
});

export type LoginFormData = z.infer<typeof LoginSchema>;

// ─── Forgot Password ───────────────────────────────────

export const ForgotPasswordSchema = z.object({
  email: z
    .string()
    .email("Please provide a valid email address")
    .min(1, "Email is required")
    .trim()
    .toLowerCase(),
});

export type ForgotPasswordFormData = z.infer<typeof ForgotPasswordSchema>;

// ─── Reset Password ────────────────────────────────────

export const ResetPasswordSchema = z.object({
  token: z.string().min(1, "Reset token is required"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password cannot exceed 128 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type ResetPasswordFormData = z.infer<typeof ResetPasswordSchema>;
