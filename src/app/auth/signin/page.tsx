"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { LoginSchema, type LoginFormData } from "@/validators/auth";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

export default function SignInPage() {
  const { login } = useAuth();
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (field: keyof LoginFormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const parsed = LoginSchema.safeParse(formData);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const mapped: Partial<Record<keyof LoginFormData, string>> = {};
      for (const [key, msgs] of Object.entries(fieldErrors)) {
        if (msgs && msgs.length > 0) {
          mapped[key as keyof LoginFormData] = msgs[0];
        }
      }
      setErrors(mapped);
      return;
    }

    setIsSubmitting(true);

    const result = await login(formData.email, formData.password);
    setIsSubmitting(false);

    if (result.success) {
      setIsSuccess(true);
    } else {
      setServerError(result.error ?? "Invalid email or password");
    }
  };

  if (isSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-editorial-warm px-4">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-editorial-sage/20">
            <svg className="h-8 w-8 text-editorial-sage" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <h1 className="mb-3 text-3xl text-editorial-charcoal">Welcome back</h1>
          <p className="mb-8 text-editorial-stone">You have been signed in successfully. Redirecting you to your dashboard...</p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-editorial-charcoal px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-editorial-stone"
          >
            Go to Dashboard
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-editorial-warm px-4 py-20">
      <Container className="w-full max-w-md">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-6 flex justify-center">
            <Logo />
          </div>
          <h1 className="mb-2 text-3xl text-editorial-charcoal">Sign in to your account</h1>
          <p className="text-sm text-editorial-stone">
            Or{" "}
            <Link href="/auth/signup" className="font-medium text-editorial-muted-blue underline underline-offset-2 transition-colors hover:text-editorial-charcoal">
              create a new account
            </Link>
          </p>
        </div>

        {/* Server Error */}
        {serverError && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700">
            {serverError}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-editorial-charcoal placeholder-editorial-clay transition-colors focus:outline-none focus:ring-2 focus:ring-editorial-muted-blue/40 ${
                errors.email ? "border-red-400" : "border-editorial-clay/50 hover:border-editorial-clay"
              }`}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-xs text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="password" className="block text-sm font-medium text-editorial-charcoal">
                Password
              </label>
              <Link
                href="/auth/forgot-password"
                className="text-xs font-medium text-editorial-muted-blue underline underline-offset-2 transition-colors hover:text-editorial-charcoal"
              >
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-editorial-charcoal placeholder-editorial-clay transition-colors focus:outline-none focus:ring-2 focus:ring-editorial-muted-blue/40 ${
                errors.password ? "border-red-400" : "border-editorial-clay/50 hover:border-editorial-clay"
              }`}
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
            {errors.password && (
              <p id="password-error" className="mt-1.5 text-xs text-red-600">
                {errors.password}
              </p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2">
            <input
              id="remember-me"
              type="checkbox"
              checked={formData.rememberMe}
              onChange={(e) => handleChange("rememberMe", e.target.checked)}
              className="h-4 w-4 rounded border-editorial-clay text-editorial-charcoal focus:ring-editorial-muted-blue"
            />
            <label htmlFor="remember-me" className="text-sm text-editorial-stone">
              Remember me for 30 days
            </label>
          </div>

          {/* Submit */}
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
                Signing in...
              </span>
            ) : (
              "Sign in"
            )}
          </button>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-editorial-clay/40" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-editorial-warm px-3 text-editorial-stone">Or continue with</span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-editorial-clay/50 bg-white px-4 py-2.5 text-sm font-medium text-editorial-stone opacity-50 transition-colors hover:bg-editorial-ivory"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .507 5.373.507 12s5.36 12 11.973 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
              </svg>
              Google
            </button>
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-editorial-clay/50 bg-white px-4 py-2.5 text-sm font-medium text-editorial-stone opacity-50 transition-colors hover:bg-editorial-ivory"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </button>
          </div>
          <p className="text-center text-xs text-editorial-clay">Coming soon</p>
        </form>
      </Container>
    </div>
  );
}
