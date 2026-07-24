import Link from "next/link";

export const metadata = {
  title: "Request Submitted | Catalyst B2B",
  description:
    "Your demo request has been received. Our team will reach out within 24 hours.",
};

/**
 * Success page — displayed after a successful lead capture form submission.
 * Users are redirected here programmatically via `useRedirectAfterSubmit`.
 */
export default function SuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-editorial-warm px-4">
      <div className="w-full max-w-lg text-center">
        {/* Success Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-editorial-sage/20">
          <svg
            className="h-10 w-10 text-editorial-sage"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        </div>

        <h1 className="mb-4 font-serif text-4xl font-medium text-editorial-charcoal">
          Thank You
        </h1>

        <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-editorial-stone">
          Your request has been submitted successfully.
          Our team will contact you within 24 hours.
        </p>

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-editorial-charcoal px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-editorial-stone"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3"
              />
            </svg>
            Return to Home
          </Link>
          <p className="text-xs text-editorial-clay">
            In the meantime, explore our{" "}
            <Link
              href="/resources"
              className="underline underline-offset-2 hover:text-editorial-charcoal"
            >
              resources
            </Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
