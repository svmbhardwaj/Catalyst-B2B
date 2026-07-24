import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Terms of Service — Catalyst B2B",
  description: "Review the terms and conditions governing the use of the Catalyst B2B platform.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <Container className="pt-24 md:pt-28">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
      </Container>

      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h1 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-editorial-charcoal sm:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-2 text-sm text-editorial-stone/60">Last updated: January 1, 2025</p>

            <div className="mt-10 space-y-6 text-base leading-relaxed text-editorial-stone">
              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">1. Acceptance of Terms</h2>
                <p className="mt-3">By accessing or using the Catalyst B2B platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">2. Description of Service</h2>
                <p className="mt-3">Catalyst B2B provides an AI-powered learning management platform for organizations. We grant you a non-exclusive, non-transferable, limited license to access and use our services in accordance with your subscription plan.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">3. User Responsibilities</h2>
                <p className="mt-3">You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to use our services in compliance with all applicable laws and regulations.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">4. Intellectual Property</h2>
                <p className="mt-3">All content, features, and functionality of the Catalyst B2B platform are owned by Catalyst and protected by intellectual property laws. You may not copy, modify, distribute, or reverse engineer any part of our platform without our prior written consent.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">5. Limitation of Liability</h2>
                <p className="mt-3">Catalyst shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services, including but not limited to loss of data, revenue, or business opportunities.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">6. Termination</h2>
                <p className="mt-3">We reserve the right to suspend or terminate your access to our services at any time for violation of these terms. Upon termination, your right to use the services will immediately cease.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">7. Changes to Terms</h2>
                <p className="mt-3">We may modify these terms at any time. We will notify you of material changes via email or through our platform. Continued use of our services after changes constitutes acceptance of the modified terms.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">8. Contact</h2>
                <p className="mt-3">For questions about these terms, please contact us at legal@catalystb2b.com.</p>
              </section>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
