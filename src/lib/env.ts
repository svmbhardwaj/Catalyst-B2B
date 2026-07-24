import { z } from "zod";

// ─── Schema ───────────────────────────────────────────

const envSchema = z.object({
  MONGODB_URI: z
    .string()
    .url("MONGODB_URI must be a valid MongoDB connection URL")
    .min(1, "MONGODB_URI is required"),

  JWT_SECRET: z
    .string()
    .min(32, "JWT_SECRET must be at least 32 characters for security")
    .optional()
    .default("catalyst-dev-secret-change-in-production"),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  NEXT_PUBLIC_SITE_URL: z
    .string()
    .url("NEXT_PUBLIC_SITE_URL must be a valid URL")
    .optional()
    .default("http://localhost:3000"),

  NEXT_PUBLIC_APP_NAME: z
    .string()
    .optional()
    .default("Catalyst B2B"),
});

export type Env = z.infer<typeof envSchema>;

// ─── Lazy validation (no eager throw on module load) ─────

let _env: Env | null = null;
let _validationError: string | null = null;

/**
 * Get validated environment variables.
 * Validates lazily on first call and caches the result.
 * Throws only if a required variable is missing.
 *
 * Safe to call in API routes and server components.
 * In client components, only `NEXT_PUBLIC_*` vars are available.
 */
export function getEnv(): Env {
  if (_env) return _env;

  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const formatted = result.error.flatten();
    const serverErrors = Object.entries(formatted.fieldErrors)
      .filter(([key]) => !key.startsWith("NEXT_PUBLIC_"))
      .map(([key, msgs]) => `  \u2022 ${key}: ${msgs?.join(", ") ?? "missing"}`);

    if (serverErrors.length > 0) {
      _validationError =
        "Environment variable validation failed. The following required variables are missing or invalid:\n" +
        serverErrors.join("\n") +
        "\n\nCreate a `.env.local` file from `.env.example` and fill in the values.\n";
      console.error("\n\u274c " + _validationError);
    }

    throw new Error(
      `Environment validation failed: ${result.error.message}`
    );
  }

  _env = result.data;
  return _env;
}

/**
 * Check if environment is valid without throwing.
 * Useful for health checks and graceful degradation.
 */
export function isEnvValid(): boolean {
  try {
    getEnv();
    return true;
  } catch {
    return false;
  }
}
