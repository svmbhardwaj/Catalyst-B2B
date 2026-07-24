import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import DemoRequest from "@/models/DemoRequest";
import { DemoSchema } from "@/validators/demo";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // ─── Validate ───────────────────────────────────────
    const parsed = DemoSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        { message: "Validation failed", errors: fieldErrors },
        { status: 422 }
      );
    }

    const {
      firstName,
      lastName,
      email,
      company,
      jobTitle,
      phone,
      companySize,
      useCase,
      message,
      consented,
    } = parsed.data;

    // ─── Connect to DB ─────────────────────────────────
    await connectDB();

    // ─── Check for existing demo request from this email ─
    const existing = await DemoRequest.findOne({ email });
    if (existing) {
      return NextResponse.json(
        {
          message:
            "A demo request for this email has already been submitted. Our team will be in touch shortly.",
        },
        { status: 409 }
      );
    }

    // ─── Create demo request ────────────────────────────
    await DemoRequest.create({
      firstName,
      lastName,
      email,
      company,
      jobTitle,
      phone: phone || undefined,
      companySize,
      useCase,
      message: message || undefined,
      consented,
    });

    return NextResponse.json(
      {
        message:
          "Your demo request has been submitted successfully. Our team will contact you within 24 hours.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[DEMO_REQUEST]", error);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
