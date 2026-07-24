"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { RegisterSchema } from "@/validators/auth";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

export default function SignUpPage() {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    company: "",
    jobTitle: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const parsed = RegisterSchema.safeParse(formData);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const mapped: Partial<Record<keyof typeof formData, string>> = {};
      for (const [key, msgs] of Object.entries(fieldErrors)) {
        if (msgs && msgs.length > 0) {
          mapped[key as keyof typeof formData] = msgs[0];
        }
      }
      setErrors(mapped);
      return;
    }

    setIsSubmitting(true);

    const result = await register(parsed.data);
    setIsSubmitting(false);

    if (result.success) {
      window.location.href = "/dashboard";
    } else {
      setServerError(result.error ?? "Registration failed");
    }
  };

  const inputClass = (field: keyof typeof formData) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-editorial-charcoal placeholder-editorial-clay transition-colors focus:outline-none focus:ring-2 focus:ring-editorial-muted-blue/40 ${
      errors[field] ? "border-red-400" : "border-editorial-clay/50 hover:border-editorial-clay"
    }`;

  return (
    <div className="flex min-h-screen items-center justify-center bg-editorial-warm px-4 py-20">
      <Container className="w-full max-w-lg">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-6 flex justify-center">
            <Logo />
          </div>
          <h1 className="mb-2 text-3xl text-editorial-charcoal">Create your account</h1>
          <p className="text-sm text-editorial-stone">
            Already have an account?{" "}
            <Link href="/auth/signin" className="font-medium text-editorial-muted-blue underline underline-offset-2 transition-colors hover:text-editorial-charcoal">
              Sign in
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
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Name */}
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">
              Full name <span className="text-red-400">*</span>
            </label>
            <input id="name" type="text" autoComplete="name" placeholder="Jane Smith" value={formData.name} onChange={(e) => handleChange("name", e.target.value)} className={inputClass("name")} aria-invalid={!!errors.name} />
            {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">
              Email address <span className="text-red-400">*</span>
            </label>
            <input id="email" type="email" autoComplete="email" placeholder="jane@company.com" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} className={inputClass("email")} aria-invalid={!!errors.email} />
            {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">
              Password <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <input id="password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Min. 8 characters" value={formData.password} onChange={(e) => handleChange("password", e.target.value)} className={`${inputClass("password")} pr-12`} aria-invalid={!!errors.password} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-editorial-stone hover:text-editorial-charcoal" tabIndex={-1} aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.774 3.162 10.066 7.5a10.49 10.49 0 0 1-4.594 5.68M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 0 0-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
                ) : (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                )}
              </button>
            </div>
            {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">
              Confirm password <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <input id="confirmPassword" type={showConfirm ? "text" : "password"} autoComplete="new-password" placeholder="Re-enter your password" value={formData.confirmPassword} onChange={(e) => handleChange("confirmPassword", e.target.value)} className={`${inputClass("confirmPassword")} pr-12`} aria-invalid={!!errors.confirmPassword} />
              <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-editorial-stone hover:text-editorial-charcoal" tabIndex={-1} aria-label={showConfirm ? "Hide password" : "Show password"}>
                {showConfirm ? (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.774 3.162 10.066 7.5a10.49 10.49 0 0 1-4.594 5.68M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 0 0-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
                ) : (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                )}
              </button>
            </div>
            {errors.confirmPassword && <p className="mt-1.5 text-xs text-red-600">{errors.confirmPassword}</p>}
          </div>

          {/* Company & Job Title */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">
                Company
              </label>
              <input id="company" type="text" autoComplete="organization" placeholder="Acme Inc." value={formData.company} onChange={(e) => handleChange("company", e.target.value)} className={inputClass("company")} />
            </div>
            <div>
              <label htmlFor="jobTitle" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">
                Job title
              </label>
              <input id="jobTitle" type="text" autoComplete="organization-title" placeholder="Software Engineer" value={formData.jobTitle} onChange={(e) => handleChange("jobTitle", e.target.value)} className={inputClass("jobTitle")} />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full rounded-xl bg-editorial-charcoal px-6 py-3 text-sm font-medium text-white transition-all hover:bg-editorial-stone disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <span className="inline-flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Creating account...
              </span>
            ) : (
              "Create account"
            )}
          </button>

          <p className="pt-2 text-center text-xs text-editorial-stone/70">
            By creating an account, you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-2 hover:text-editorial-charcoal">Terms of Service</Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-editorial-charcoal">Privacy Policy</Link>.
          </p>
        </form>
      </Container>
    </div>
  );
}
