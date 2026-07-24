import Link from "next/link";
import Container from "@/components/ui/Container";
import { FiPlay, FiArrowRight, FiCheckSquare } from "react-icons/fi";

export const metadata = {
  title: "Watch Demo | Catalyst B2B — See Our Platform in Action",
  description:
    "Watch a comprehensive overview of the Catalyst B2B enterprise learning platform. See AI-powered learning paths, analytics, and integrations in action.",
};

const HIGHLIGHTS = [
  {
    title: "AI-Powered Learning Paths",
    description:
      "Watch how our AI engine creates personalized learning journeys for every employee based on their role, skills, and career goals.",
    time: "0:45",
  },
  {
    title: "Real-Time Analytics Dashboard",
    description:
      "See the comprehensive analytics dashboard that gives L&D leaders instant visibility into skill development across the organization.",
    time: "1:30",
  },
  {
    title: "Enterprise Integrations",
    description:
      "Learn how Catalyst seamlessly integrates with your existing HRIS, SSO, and productivity tools.",
    time: "2:15",
  },
  {
    title: "Custom Content Authoring",
    description:
      "Explore our powerful authoring tools that let you create and manage proprietary learning content.",
    time: "3:00",
  },
];

export default function WatchDemoPage() {
  return (
    <>
      {/* Hero Section with Video Player */}
      <section className="relative bg-editorial-charcoal pt-32 pb-20 md:pt-40 md:pb-28">
        <Container>
          {/* Breadcrumbs */}
          <nav className="mb-8 flex items-center gap-2 text-sm text-white/50">
            <Link href="/" className="transition-colors hover:text-white/80">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/80">Watch Demo</span>
          </nav>

          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-medium tracking-widest text-editorial-sage uppercase">
              Product Overview
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-tight text-editorial-warm sm:text-5xl md:text-6xl">
              See Catalyst B2B in Action
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/60">
              Watch a comprehensive walkthrough of our enterprise learning platform. See how
              organizations are transforming their workforce development with AI-powered learning.
            </p>
          </div>

          {/* Video Player */}
          <div className="mx-auto mt-12 max-w-5xl">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-editorial-stone/30 to-editorial-charcoal shadow-2xl">
              {/* Video placeholder with play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="group cursor-pointer">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-editorial-warm/90 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-editorial-warm sm:h-24 sm:w-24">
                    <FiPlay className="ml-1 h-8 w-8 text-editorial-charcoal sm:h-10 sm:w-10" />
                  </div>
                  <p className="mt-4 text-center text-sm font-medium text-white/70">
                    Play Overview Video (4:30)
                  </p>
                </div>
              </div>

              {/* Decorative gradients */}
              <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-editorial-muted-blue/20 blur-3xl" />
              <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-editorial-sage/20 blur-3xl" />
            </div>
          </div>
        </Container>
      </section>

      {/* Key Moments / Highlights */}
      <section className="bg-editorial-warm py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium tracking-widest text-editorial-muted-blue uppercase">
              Key Moments
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-editorial-charcoal sm:text-4xl">
              What You&apos;ll See
            </h2>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-editorial-clay/40 bg-white/50 p-6 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(45,42,36,0.06)] hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between">
                  <FiCheckSquare className="mt-0.5 h-5 w-5 text-editorial-sage" aria-hidden="true" />
                  <span className="rounded-full bg-editorial-ivory px-3 py-1 text-xs font-medium text-editorial-stone">
                    {item.time}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-lg font-medium text-editorial-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-editorial-stone">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Feature Grid */}
      <section className="border-t border-editorial-clay/30 bg-editorial-ivory py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-medium text-editorial-charcoal sm:text-4xl">
              Ready to Experience It Firsthand?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-editorial-stone">
              Get a personalized demo tailored to your organization&apos;s specific needs and use
              cases.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-editorial-charcoal px-8 py-3.5 text-sm font-medium text-editorial-warm transition-all hover:bg-editorial-stone"
              >
                Request a Personalized Demo
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-editorial-clay/50 px-8 py-3.5 text-sm font-medium text-editorial-charcoal transition-colors hover:bg-white"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
