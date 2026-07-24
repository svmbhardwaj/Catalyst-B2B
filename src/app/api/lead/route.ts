import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Lead from "@/models/Lead";
import { LeadSchema } from "@/validators/lead";

// ─── In-memory rate limiter ──────────────────────────
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX = 5; // max requests per window per IP

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0 };
  }

  record.count += 1;
  return { allowed: true, remaining: RATE_LIMIT_MAX - record.count };
}

// Periodically purge stale entries to avoid memory leak
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, val] of rateLimitStore) {
      if (now > val.resetAt) rateLimitStore.delete(key);
    }
  }, 60_000).unref?.();
}

// ─── Payload size limit ──────────────────────────────
const MAX_PAYLOAD_BYTES = 1024; // 1 KB

// ─── Helpers ─────────────────────────────────────────
function json(body: unknown, status: number) {
  return NextResponse.json(body, { status });
}

// ─── POST /api/lead ──────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    // ---- 1. Rate limit check ----
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "127.0.0.1";

    const { allowed } = checkRateLimit(ip);

    if (!allowed) {
      return json(
        {
          message: "Too many requests. Please wait a moment and try again.",
        },
        429
      );
    }

    // ---- 2. Payload size check ----
    const rawBody = await request.text();

    if (Buffer.byteLength(rawBody, "utf-8") > MAX_PAYLOAD_BYTES) {
      return json(
        {
          message: "Payload too large. Please reduce the size of your submission.",
        },
        400
      );
    }

    // Parse the JSON body
    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return json(
        {
          message: "Invalid JSON payload.",
        },
        400
      );
    }

    // ---- 3. Zod validation ----
    const validationResult = LeadSchema.safeParse(body);

    if (!validationResult.success) {
      const fieldErrors = validationResult.error.flatten().fieldErrors;

      return json(
        {
          message: "Validation failed. Please check your input.",
          errors: fieldErrors,
        },
        400
      );
    }

    const { name, email, company } = validationResult.data;

    // ---- 4. Database ----
    await connectDB();

    // Check for existing lead with same email
    const existingLead = await Lead.findOne({ email });

    if (existingLead) {
      return json(
        {
          message: "A lead with this email already exists.",
        },
        409
      );
    }

    // Create and save the lead
    const lead = await Lead.create({ name, email, company });

    return json(
      {
        message: "Lead captured successfully.",
        data: {
          id: lead._id.toString(),
          name: lead.name,
          email: lead.email,
          company: lead.company,
          createdAt: lead.createdAt,
        },
      },
      200
    );
  } catch (error) {
    console.error("Lead capture error:", error);

    return json(
      {
        message: "An unexpected error occurred. Please try again later.",
      },
      500
    );
  }
}
