import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Privacy Policy — Catalyst B2B",
  description: "Learn how Catalyst B2B collects, uses, and protects your personal data.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <Container className="pt-24 md:pt-28">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      </Container>

      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h1 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-editorial-charcoal sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-editorial-stone/60">Last updated: January 1, 2025</p>

            <div className="mt-10 space-y-6 text-base leading-relaxed text-editorial-stone">
              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">1. Information We Collect</h2>
                <p className="mt-3">We collect information you provide directly to us, including name, email address, company name, and phone number when you fill out forms on our website, request a demo, or communicate with us.</p>
                <p className="mt-3">We also automatically collect certain information when you visit our website, including your IP address, browser type, operating system, and usage patterns through cookies and similar technologies.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">2. How We Use Your Information</h2>
                <p className="mt-3">We use the information we collect to:</p>
                <ul className="mt-3 list-disc pl-6 space-y-2">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Respond to your inquiries and fulfill your requests</li>
                  <li>Send you technical notices, updates, and support messages</li>
                  <li>Monitor and analyze trends, usage, and activities</li>
                  <li>Comply with legal obligations and protect our rights</li>
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">3. Data Sharing and Disclosure</h2>
                <p className="mt-3">We do not sell your personal information. We may share your information with trusted third-party service providers who assist us in operating our website and services, subject to strict confidentiality agreements.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">4. Data Security</h2>
                <p className="mt-3">We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption at rest and in transit, regular security audits, and access controls.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">5. Your Rights</h2>
                <p className="mt-3">Depending on your jurisdiction, you may have the right to access, correct, delete, or port your personal data. You may also have the right to restrict or object to certain processing activities. To exercise these rights, please contact us at privacy@catalystb2b.com.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">6. Contact</h2>
                <p className="mt-3">If you have any questions about this Privacy Policy, please contact us at privacy@catalystb2b.com or write to us at: Catalyst B2B, 100 Market Street, San Francisco, CA 94105.</p>
              </section>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
