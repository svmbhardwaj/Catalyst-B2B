"use client";

import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { FiBookOpen, FiSettings, FiShield, FiCode, FiLifeBuoy, FiBarChart2, FiUsers, FiGlobe } from "react-icons/fi";
const docSections = [
  { icon: FiBookOpen, title: "Getting Started", description: "Quick start guides and platform overview to get you up and running.", href: "#" },
  { icon: FiSettings, title: "Platform Setup", description: "Configure your workspace, integrations, and user permissions.", href: "#" },
  { icon: FiUsers, title: "User Management", description: "Manage users, roles, teams, and access controls.", href: "#" },
  { icon: FiBarChart2, title: "Analytics & Reports", description: "Understanding dashboards, metrics, and custom reports.", href: "#" },
  { icon: FiShield, title: "Security & Compliance", description: "Security features, compliance certifications, and data policies.", href: "#" },
  { icon: FiCode, title: "API Reference", description: "REST API documentation, webhooks, and SDK samples.", href: "#" },
  { icon: FiGlobe, title: "Integrations Guide", description: "Connect Catalyst with your existing tools and systems.", href: "#" },
  { icon: FiLifeBuoy, title: "Support & Troubleshooting", description: "Common issues, FAQs, and how to get help.", href: "#" },
];

export default function DocsPage() {
  return (
    <>
      <Container className="pt-24 md:pt-28">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Documentation" }]} />
      </Container>

      <section className="py-16 md:py-20">
        <Container>
          <SectionTitle
            badge="Documentation"
            title="Everything You Need to Succeed"
            subtitle="Comprehensive guides, API references, and best practices to help you get the most out of Catalyst B2B."
          />

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {docSections.map((section) => {
              const Icon = section.icon;
              return (
                <Link
                  key={section.title}
                  href={section.href}
                  className="group rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-6 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(45,42,36,0.06)] hover:-translate-y-0.5"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-editorial-ivory text-editorial-stone group-hover:bg-editorial-beige transition-colors">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-editorial-charcoal group-hover:text-editorial-muted-blue transition-colors">
                    {section.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-editorial-stone">{section.description}</p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
