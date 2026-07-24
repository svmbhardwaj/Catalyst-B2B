import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { LoginSchema } from "@/validators/auth";
import { signToken, setAuthCookie } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // ─── Validate ───────────────────────────────────────
    const parsed = LoginSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        { message: "Validation failed", errors: fieldErrors },
        { status: 422 }
      );
    }

    const { email, password } = parsed.data;

    // ─── Connect to DB ─────────────────────────────────
    await connectDB();

    // ─── Find user (include password) ────────────────────
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    // ─── Verify password ────────────────────────────────
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    // ─── Sign JWT ───────────────────────────────────────
    const token = signToken(user);

    // ─── Set cookie ─────────────────────────────────────
    await setAuthCookie(token);

    return NextResponse.json({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        company: user.company,
        jobTitle: user.jobTitle,
      },
      message: "Signed in successfully",
    });
  } catch (error) {
    console.error("[AUTH_LOGIN]", error);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
