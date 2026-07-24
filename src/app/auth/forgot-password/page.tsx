"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ForgotPasswordSchema } from "@/validators/auth";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = ForgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setError(fieldErrors.email?.[0] ?? "Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? "Something went wrong. Please try again.");
        setIsSubmitting(false);
        return;
      }

      setIsSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Network error. Please check your connection."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-editorial-warm px-4 py-20">
      <Container className="w-full max-w-md">
        <div className="mb-10 text-center">
          <div className="mb-6 flex justify-center">
            <Logo />
          </div>
          <h1 className="mb-2 text-3xl text-editorial-charcoal">Reset your password</h1>
          <p className="text-sm text-editorial-stone">
            Remember your password?{" "}
            <Link href="/auth/signin" className="font-medium text-editorial-muted-blue underline underline-offset-2 transition-colors hover:text-editorial-charcoal">
              Back to sign in
            </Link>
          </p>
        </div>

        {isSuccess ? (
          <div className="rounded-2xl border border-editorial-sage/30 bg-editorial-sage/5 px-8 py-10 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-editorial-sage/20">
              <svg className="h-7 w-7 text-editorial-sage" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9v.906a2.25 2.25 0 0 1-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 0 0 1.183 1.981l6.478 3.488m8.839 2.51-4.66-2.51m0 0-1.023-.55a2.25 2.25 0 0 0-2.134 0l-1.022.55m0 0-4.661 2.51m16.5 1.615a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V8.844a2.25 2.25 0 0 1 1.183-1.981l7.5-4.039a2.25 2.25 0 0 1 2.134 0l7.5 4.039a2.25 2.25 0 0 1 1.183 1.98V19.5Z" />
              </svg>
            </div>
            <h2 className="mb-2 text-xl text-editorial-charcoal">Check your email</h2>
            <p className="mb-6 text-sm leading-relaxed text-editorial-stone">
              If an account with <span className="font-medium text-editorial-charcoal">{email}</span> exists, we have sent a password reset link. Please check your inbox and follow the instructions.
            </p>
            <p className="text-xs text-editorial-clay">Did not receive the email? Check your spam folder or try again.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <p className="text-sm leading-relaxed text-editorial-stone">
              Enter the email address associated with your account and we will send you a link to reset your password.
            </p>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full rounded-xl border border-editorial-clay/50 bg-white px-4 py-3 text-sm text-editorial-charcoal placeholder-editorial-clay transition-colors hover:border-editorial-clay focus:outline-none focus:ring-2 focus:ring-editorial-muted-blue/40"
                required
              />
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
                  Sending reset link...
                </span>
              ) : (
                "Send reset link"
              )}
            </button>
          </form>
        )}
      </Container>
    </div>
  );
}
