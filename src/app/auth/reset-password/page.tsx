"use client";

import { useState, type FormEvent, use } from "react";
import Link from "next/link";
import { ResetPasswordSchema, type ResetPasswordFormData } from "@/validators/auth";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

export default function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const resolvedParams = use(searchParams);
  const tokenFromUrl = resolvedParams?.token ?? "";

  const [formData, setFormData] = useState({
    token: tokenFromUrl,
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const data: ResetPasswordFormData = {
      token: formData.token,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
    };

    const parsed = ResetPasswordSchema.safeParse(data);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const mapped: Record<string, string> = {};
      for (const [key, msgs] of Object.entries(fieldErrors)) {
        if (msgs && msgs.length > 0) mapped[key] = msgs[0];
      }
      setErrors(mapped);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setServerError(result.message ?? "Failed to reset password");
        setIsSubmitting(false);
        return;
      }

      setIsSuccess(true);
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Network error. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!tokenFromUrl && !isSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-editorial-warm px-4">
        <Container className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
            <svg className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
          </div>
          <h1 className="mb-3 text-3xl text-editorial-charcoal">Invalid reset link</h1>
          <p className="mb-8 text-sm text-editorial-stone">This password reset link is missing or invalid. Please request a new one.</p>
          <Link href="/auth/forgot-password" className="inline-flex items-center gap-2 rounded-xl bg-editorial-charcoal px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-editorial-stone">
            Request new reset link
          </Link>
        </Container>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-editorial-warm px-4">
        <Container className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-editorial-sage/20">
            <svg className="h-8 w-8 text-editorial-sage" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <h1 className="mb-3 text-3xl text-editorial-charcoal">Password reset successful</h1>
          <p className="mb-8 text-sm text-editorial-stone">Your password has been updated. You can now sign in with your new password.</p>
          <Link href="/auth/signin" className="inline-flex items-center gap-2 rounded-xl bg-editorial-charcoal px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-editorial-stone">
            Sign in with new password
          </Link>
        </Container>
      </div>
    );
  }

  const inputClass = (field: string) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-editorial-charcoal placeholder-editorial-clay transition-colors focus:outline-none focus:ring-2 focus:ring-editorial-muted-blue/40 ${
      errors[field] ? "border-red-400" : "border-editorial-clay/50 hover:border-editorial-clay"
    }`;

  return (
    <div className="flex min-h-screen items-center justify-center bg-editorial-warm px-4 py-20">
      <Container className="w-full max-w-md">
        <div className="mb-10 text-center">
          <div className="mb-6 flex justify-center">
            <Logo />
          </div>
          <h1 className="mb-2 text-3xl text-editorial-charcoal">Set new password</h1>
          <p className="text-sm text-editorial-stone">Choose a new password for your account.</p>
        </div>

        {serverError && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700">{serverError}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">
              New password <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <input id="password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Min. 8 characters" value={formData.password} onChange={(e) => handleChange("password", e.target.value)} className={`${inputClass("password")} pr-12`} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-editorial-stone hover:text-editorial-charcoal" tabIndex={-1} aria-label={showPassword ? "Hide password" : "Show password"}>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  {showPassword ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.774 3.162 10.066 7.5a10.49 10.49 0 0 1-4.594 5.68M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 0 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                  )}
                </svg>
              </button>
            </div>
            {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">
              Confirm new password <span className="text-red-400">*</span>
            </label>
            <input id="confirmPassword" type="password" autoComplete="new-password" placeholder="Re-enter your new password" value={formData.confirmPassword} onChange={(e) => handleChange("confirmPassword", e.target.value)} className={inputClass("confirmPassword")} />
            {errors.confirmPassword && <p className="mt-1.5 text-xs text-red-600">{errors.confirmPassword}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-editorial-charcoal px-6 py-3 text-sm font-medium text-white transition-all hover:bg-editorial-stone disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <span className="inline-flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Resetting password...
              </span>
            ) : (
              "Reset password"
            )}
          </button>
        </form>
      </Container>
    </div>
  );
}
