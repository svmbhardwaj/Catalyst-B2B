import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import PasswordResetToken from "@/models/PasswordResetToken";
import { ForgotPasswordSchema } from "@/validators/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // ─── Validate ───────────────────────────────────────
    const parsed = ForgotPasswordSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        { message: "Validation failed", errors: fieldErrors },
        { status: 422 }
      );
    }

    const { email } = parsed.data;

    // ─── Connect to DB ─────────────────────────────────
    await connectDB();

    // ─── Check user exists (don't reveal if not) ────────
    const user = await User.findOne({ email });

    // Always return success to prevent email enumeration
    if (!user) {
      return NextResponse.json({
        message:
          "If an account with that email exists, a password reset link has been sent.",
      });
    }

    // ─── Delete any existing tokens for this email ──────
    await PasswordResetToken.deleteMany({ email });

    // ─── Generate reset token ───────────────────────────
    const resetToken = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await PasswordResetToken.create({
      email,
      token: resetToken,
      expiresAt,
    });

    // ─── In production, send email via Resend/SendGrid ──
    // const resetUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/auth/reset-password?token=${resetToken}`;
    // await sendPasswordResetEmail(email, resetUrl);

    console.info(
      `[AUTH_FORGOT_PASSWORD] Reset token for ${email}: ${resetToken}`
    );

    return NextResponse.json({
      message:
        "If an account with that email exists, a password reset link has been sent.",
    });
  } catch (error) {
    console.error("[AUTH_FORGOT_PASSWORD]", error);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
