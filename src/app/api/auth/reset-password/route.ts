import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import PasswordResetToken from "@/models/PasswordResetToken";
import { ResetPasswordSchema } from "@/validators/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // ─── Validate ───────────────────────────────────────
    const parsed = ResetPasswordSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        { message: "Validation failed", errors: fieldErrors },
        { status: 422 }
      );
    }

    const { token, password } = parsed.data;

    // ─── Connect to DB ─────────────────────────────────
    await connectDB();

    // ─── Find valid token ───────────────────────────────
    const resetToken = await PasswordResetToken.findOne({
      token,
      expiresAt: { $gt: new Date() },
    });

    if (!resetToken) {
      return NextResponse.json(
        {
          message:
            "Invalid or expired reset token. Please request a new password reset link.",
        },
        { status: 400 }
      );
    }

    // ─── Find user and update password ──────────────────
    const user = await User.findOne({ email: resetToken.email }).select(
      "+password"
    );
    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    user.password = password; // Pre-save hook will hash it
    await user.save();

    // ─── Delete used token ──────────────────────────────
    await PasswordResetToken.deleteOne({ _id: resetToken._id });

    return NextResponse.json({
      message: "Password reset successfully. You can now sign in with your new password.",
    });
  } catch (error) {
    console.error("[AUTH_RESET_PASSWORD]", error);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
