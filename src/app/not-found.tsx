import Link from "next/link";
import Container from "@/components/ui/Container";
import { FiHome } from "react-icons/fi";

export const metadata = {
  title: "Page Not Found — Catalyst B2B",
};

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] items-center justify-center">
      <div className="text-center">
        <p className="font-serif text-8xl font-medium text-editorial-clay">404</p>
        <h1 className="mt-4 font-serif text-3xl font-medium text-editorial-charcoal sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-base text-editorial-stone max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-editorial-charcoal px-6 py-3 text-sm font-medium text-editorial-warm transition-colors hover:bg-editorial-stone"
          >
            <FiHome className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-editorial-clay px-6 py-3 text-sm font-medium text-editorial-charcoal transition-colors hover:bg-editorial-ivory"
          >
            Contact Support
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3 max-w-lg mx-auto">
          {[
            { label: "Features", href: "/#features" },
            { label: "Pricing", href: "/pricing" },
            { label: "Blog", href: "/blog" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-xl border border-editorial-clay/40 bg-editorial-warm px-4 py-3 text-sm font-medium text-editorial-stone transition-colors hover:bg-editorial-ivory hover:text-editorial-charcoal"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </Container>
  );
}
