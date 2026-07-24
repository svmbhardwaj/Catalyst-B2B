"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { SECURITY_FEATURES } from "@/constants/content";

import { FiCheck, FiArrowRight, FiShield } from "react-icons/fi";
import { staggerContainer, staggerItem } from "@/lib/animations";

const certifications = [
  { name: "SOC 2 Type II", description: "Annual audit covering security, availability, and confidentiality." },
  { name: "GDPR", description: "Full compliance with EU data protection regulations." },
  { name: "CCPA", description: "Compliant with California consumer privacy requirements." },
  { name: "HIPAA", description: "Business associate agreements available for healthcare organizations." },
  { name: "ISO 27001", description: "Information security management system certified." },
  { name: "FedRAMP", description: "Moderate impact level authorized for government agencies." },
];

export default function SecurityPage() {
  return (
    <>
      <Container className="pt-24 md:pt-28">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Security" }]} />
      </Container>

      {/* Hero */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="accent" className="mb-5">Security & Compliance</Badge>
            <h1 className="font-serif text-5xl font-medium leading-[1.1] tracking-tight text-editorial-charcoal sm:text-6xl lg:text-7xl">
              Enterprise-Grade Security You Can Trust
            </h1>
            <p className="mt-5 text-base leading-relaxed text-editorial-stone max-w-2xl mx-auto">
              Your data is protected by industry-leading security measures, certifications, and compliance frameworks. We treat security as a foundational feature, not an afterthought.
            </p>
          </div>
        </Container>
      </section>

      {/* Certifications */}
      <Section background="gray">
        <SectionTitle
          badge="Certifications"
          title="Industry-Standard Certifications"
          subtitle="Independent audits validate our commitment to security and compliance."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.name}
              variants={staggerItem}
              className="rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-8"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-editorial-sage/10">
                <FiShield className="h-5 w-5 text-editorial-sage" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg font-medium text-editorial-charcoal">{cert.name}</h3>
              <p className="mt-2 text-sm text-editorial-stone">{cert.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Features Grid */}
      <Section>
        <SectionTitle
          badge="Security Features"
          title="Comprehensive Protection at Every Layer"
          subtitle="From infrastructure to application, every layer of our platform is designed with security in mind."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2"
        >
          {SECURITY_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={staggerItem}
                className="rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-8 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(45,42,36,0.06)]"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-editorial-ivory text-editorial-stone">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl font-medium text-editorial-charcoal">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-editorial-stone">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </Section>

      {/* Trust Principles */}
      <Section background="gray">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-editorial-charcoal sm:text-5xl">
            Our Commitment to Trust
          </h2>
          <ul className="mt-10 space-y-4 text-left max-w-xl mx-auto">
            {[
              "Your data belongs to you — we never share or sell customer data",
              "All data is encrypted at rest and in transit by default",
              "We undergo annual SOC 2 Type II audits by independent third parties",
              "Enterprise customers can request custom security reviews and penetration testing",
              "We maintain a responsible disclosure program for security researchers",
            ].map((principle) => (
              <li key={principle} className="flex items-start gap-3">
                <FiCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-editorial-sage" aria-hidden="true" />
                <span className="text-sm text-editorial-stone">{principle}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button variant="primary" className="gap-2">
              Download Security Whitepaper
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
