"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { DemoSchema, type DemoFormData } from "@/validators/demo";
import Container from "@/components/ui/Container";
import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import { STATISTICS, TRUSTED_COMPANIES } from "@/constants";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

const COMPANY_SIZES = [
  { value: "1-10" as const, label: "1-10 employees" },
  { value: "11-50" as const, label: "11-50 employees" },
  { value: "51-200" as const, label: "51-200 employees" },
  { value: "201-1000" as const, label: "201-1000 employees" },
  { value: "1001-5000" as const, label: "1001-5000 employees" },
  { value: "5000+" as const, label: "5000+ employees" },
];

const USE_CASES = [
  { value: "employee-onboarding" as const, label: "Employee Onboarding" },
  { value: "compliance-training" as const, label: "Compliance Training" },
  { value: "leadership-development" as const, label: "Leadership Development" },
  { value: "skills-upskilling" as const, label: "Skills Upskilling" },
  { value: "customer-training" as const, label: "Customer Training" },
  { value: "other" as const, label: "Other" },
];

export default function RequestDemoPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    jobTitle: "",
    phone: "",
    companySize: "" as DemoFormData["companySize"] | "",
    useCase: "" as DemoFormData["useCase"] | "",
    message: "",
    consented: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const setField = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const data: DemoFormData = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      company: formData.company,
      jobTitle: formData.jobTitle,
      phone: formData.phone || undefined,
      companySize: formData.companySize as DemoFormData["companySize"],
      useCase: formData.useCase as DemoFormData["useCase"],
      message: formData.message || undefined,
      consented: formData.consented,
    };

    const parsed = DemoSchema.safeParse(data);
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
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const result = await response.json();

      if (!response.ok) {
        setServerError(result.message ?? "Submission failed. Please try again.");
        setIsSubmitting(false);
        return;
      }

      setIsSuccess(true);
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Network error. Please check your connection."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-editorial-charcoal placeholder-editorial-clay transition-colors focus:outline-none focus:ring-2 focus:ring-editorial-muted-blue/40 ${
      errors[field] ? "border-red-400" : "border-editorial-clay/50 hover:border-editorial-clay"
    }`;

  if (isSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-editorial-warm px-4">
        <Container className="w-full max-w-lg text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-editorial-sage/20">
            <svg className="h-10 w-10 text-editorial-sage" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <h1 className="mb-4 text-4xl text-editorial-charcoal">Thank you for your interest</h1>
          <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-editorial-stone">
            Your demo request has been received. A member of our team will reach out to you within 24 hours to schedule a personalized walkthrough of Catalyst B2B.
          </p>
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 rounded-xl bg-editorial-charcoal px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-editorial-stone">
              Back to Home
            </Link>
            <p className="text-xs text-editorial-clay">In the meantime, explore our <Link href="/resources" className="underline underline-offset-2 hover:text-editorial-charcoal">resources</Link>.</p>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <Section background="gray" className="pt-32 pb-20">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Request a Demo" },
            ]}
            className="mb-8"
          />
          <div className="grid items-start gap-16 lg:grid-cols-2">
            {/* Left: Form */}
            <div>
              <SectionTitle
                title="Request a Demo"
                subtitle="Fill out the form and our team will show you how Catalyst B2B can transform your organization's learning and development."
                align="left"
                className="mb-8"
              />

              {serverError && (
                <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700">
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Name row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">First name <span className="text-red-400">*</span></label>
                    <input id="firstName" type="text" autoComplete="given-name" placeholder="Jane" value={formData.firstName} onChange={(e) => setField("firstName", e.target.value)} className={inputClass("firstName")} />
                    {errors.firstName && <p className="mt-1.5 text-xs text-red-600">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">Last name <span className="text-red-400">*</span></label>
                    <input id="lastName" type="text" autoComplete="family-name" placeholder="Smith" value={formData.lastName} onChange={(e) => setField("lastName", e.target.value)} className={inputClass("lastName")} />
                    {errors.lastName && <p className="mt-1.5 text-xs text-red-600">{errors.lastName}</p>}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">Work email <span className="text-red-400">*</span></label>
                  <input id="email" type="email" autoComplete="email" placeholder="jane.smith@company.com" value={formData.email} onChange={(e) => setField("email", e.target.value)} className={inputClass("email")} />
                  {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                </div>

                {/* Company & Job Title */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">Company <span className="text-red-400">*</span></label>
                    <input id="company" type="text" autoComplete="organization" placeholder="Acme Inc." value={formData.company} onChange={(e) => setField("company", e.target.value)} className={inputClass("company")} />
                    {errors.company && <p className="mt-1.5 text-xs text-red-600">{errors.company}</p>}
                  </div>
                  <div>
                    <label htmlFor="jobTitle" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">Job title <span className="text-red-400">*</span></label>
                    <input id="jobTitle" type="text" autoComplete="organization-title" placeholder="VP of Learning" value={formData.jobTitle} onChange={(e) => setField("jobTitle", e.target.value)} className={inputClass("jobTitle")} />
                    {errors.jobTitle && <p className="mt-1.5 text-xs text-red-600">{errors.jobTitle}</p>}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">Phone number <span className="text-editorial-clay">(optional)</span></label>
                  <input id="phone" type="tel" autoComplete="tel" placeholder="+1 (555) 123-4567" value={formData.phone} onChange={(e) => setField("phone", e.target.value)} className={inputClass("phone")} />
                </div>

                {/* Company Size */}
                <div>
                  <label htmlFor="companySize" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">Company size <span className="text-red-400">*</span></label>
                  <select id="companySize" value={formData.companySize} onChange={(e) => setField("companySize", e.target.value)} className={inputClass("companySize")}>
                    <option value="" disabled>Select company size</option>
                    {COMPANY_SIZES.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                  {errors.companySize && <p className="mt-1.5 text-xs text-red-600">{errors.companySize}</p>}
                </div>

                {/* Use Case */}
                <div>
                  <label htmlFor="useCase" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">Primary use case <span className="text-red-400">*</span></label>
                  <select id="useCase" value={formData.useCase} onChange={(e) => setField("useCase", e.target.value)} className={inputClass("useCase")}>
                    <option value="" disabled>Select primary use case</option>
                    {USE_CASES.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                  {errors.useCase && <p className="mt-1.5 text-xs text-red-600">{errors.useCase}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-editorial-charcoal">
                    Additional details <span className="text-editorial-clay">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your learning and development needs, timeline, and any specific requirements..."
                    value={formData.message}
                    onChange={(e) => setField("message", e.target.value)}
                    className={`${inputClass("message")} resize-y min-h-[100px]`}
                  />
                </div>

                {/* Consent */}
                <div className="flex items-start gap-3">
                  <input
                    id="consented"
                    type="checkbox"
                    checked={formData.consented}
                    onChange={(e) => setField("consented", e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-editorial-clay text-editorial-charcoal focus:ring-editorial-muted-blue"
                  />
                  <label htmlFor="consented" className="text-sm leading-relaxed text-editorial-stone">
                    I agree to be contacted by Catalyst about this demo request. View our{" "}
                    <Link href="/privacy" className="underline underline-offset-2 hover:text-editorial-charcoal">Privacy Policy</Link>. <span className="text-red-400">*</span>
                  </label>
                </div>
                {errors.consented && <p className="text-xs text-red-600">{errors.consented}</p>}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 w-full rounded-xl bg-editorial-charcoal px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-editorial-stone disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2">
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      Request a Demo
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </span>
                  )}
                </button>
              </form>
            </div>

            {/* Right: Trust signals */}
            <div className="lg:sticky lg:top-32">
              <div className="rounded-2xl border border-editorial-clay/30 bg-white/50 p-8 backdrop-blur-sm">
                <h2 className="mb-6 text-2xl text-editorial-charcoal">Why Catalyst B2B?</h2>
                <ul className="space-y-5">
                  {[
                    { title: "Personalized Demo", desc: "30-minute walkthrough tailored to your organization's specific needs and use cases." },
                    { title: "No Commitment Required", desc: "See the platform in action with zero pressure and no sales pitch." },
                    { title: "Expert-Led Session", desc: "Speak directly with a product specialist who understands enterprise L&D challenges." },
                    { title: "ROI Assessment", desc: "Receive a customized analysis of how Catalyst can impact your learning metrics." },
                    { title: "Q&A Priority", desc: "Bring your team and get all your questions answered in real-time." },
                  ].map((item) => (
                    <li key={item.title} className="flex gap-4">
                      <svg className="mt-0.5 h-5 w-5 shrink-0 text-editorial-sage" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                      <div>
                        <p className="text-sm font-medium text-editorial-charcoal">{item.title}</p>
                        <p className="mt-0.5 text-xs text-editorial-stone">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Trusted Companies */}
      <Section background="white" className="py-16">
        <Container>
          <p className="mb-8 text-center text-xs font-medium tracking-widest text-editorial-stone uppercase">
            Trusted by leading organizations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {TRUSTED_COMPANIES.map((company) => (
              <span
                key={company.name}
                className="text-lg font-serif tracking-tight text-editorial-clay"
              >
                {company.name}
              </span>
            ))}
          </div>
        </Container>
      </Section>

      {/* Stats */}
      <Section background="gray" className="py-16">
        <Container>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATISTICS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl text-editorial-charcoal">{stat.value}</p>
                <p className="mt-1 text-xs text-editorial-stone">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
