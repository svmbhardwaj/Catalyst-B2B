import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { RegisterSchema } from "@/validators/auth";
import { signToken, setAuthCookie } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // ─── Validate ───────────────────────────────────────
    const parsed = RegisterSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        { message: "Validation failed", errors: fieldErrors },
        { status: 422 }
      );
    }

    const { name, email, password, company, jobTitle } = parsed.data;

    // ─── Connect to DB ─────────────────────────────────
    await connectDB();

    // ─── Check for existing user ────────────────────────
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "An account with this email already exists" },
        { status: 409 }
      );
    }

    // ─── Create user ────────────────────────────────────
    const user = await User.create({
      name,
      email,
      password,
      company,
      jobTitle,
    });

    // ─── Sign JWT ───────────────────────────────────────
    const token = signToken(user);

    // ─── Set cookie ─────────────────────────────────────
    await setAuthCookie(token);

    return NextResponse.json(
      {
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          company: user.company,
          jobTitle: user.jobTitle,
        },
        message: "Account created successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[AUTH_REGISTER]", error);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
