"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PRICING_PLANS, FAQ_CATEGORIES } from "@/constants/content";
import Container from "@/components/ui/Container";
import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { cn } from "@/lib/utils";
export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">("monthly");

  return (
    <>
      {/* Breadcrumbs */}
      <Container className="pt-24 md:pt-28">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Pricing" },
          ]}
        />
      </Container>

      {/* Header */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionTitle
            badge="Pricing"
            title="Simple, Transparent Pricing"
            subtitle="Choose the plan that fits your organization. All plans include a 14-day free trial — no credit card required."
          />

          {/* Billing Toggle */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setBillingPeriod("monthly")}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-all",
                billingPeriod === "monthly"
                  ? "bg-editorial-charcoal text-editorial-warm"
                  : "text-editorial-stone hover:text-editorial-charcoal"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingPeriod("annual")}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-all",
                billingPeriod === "annual"
                  ? "bg-editorial-charcoal text-editorial-warm"
                  : "text-editorial-stone hover:text-editorial-charcoal"
              )}
            >
              Annual
              <span className="ml-1.5 text-xs text-editorial-sage">Save 20%</span>
            </button>
          </div>

          {/* Pricing Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-12 grid gap-8 lg:grid-cols-3"
          >
            {PRICING_PLANS.map((plan) => (
              <motion.div
                key={plan.name}
                variants={staggerItem}
                className={cn(
                  "relative rounded-2xl border p-8 transition-all duration-300",
                  plan.highlighted
                    ? "border-editorial-muted-blue bg-editorial-warm shadow-[0_8px_32px_rgba(45,42,36,0.08)] scale-[1.02]"
                    : "border-editorial-clay/40 bg-editorial-warm hover:shadow-[0_8px_24px_rgba(45,42,36,0.06)]"
                )}
              >
                {plan.badge && (
                  <Badge variant="accent" className="absolute -top-3 left-1/2 -translate-x-1/2">
                    {plan.badge}
                  </Badge>
                )}

                <div className="mb-6">
                  <h3 className="font-serif text-2xl font-medium text-editorial-charcoal">{plan.name}</h3>
                  <p className="mt-2 text-sm text-editorial-stone">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <span className="font-serif text-5xl font-medium text-editorial-charcoal">{plan.price}</span>
                  {plan.period && (
                    <span className="ml-1 text-sm text-editorial-stone">{plan.period}</span>
                  )}
                </div>

                <ul className="mb-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <FiCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-editorial-sage" aria-hidden="true" />
                      <span className="text-sm text-editorial-stone">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.highlighted ? "primary" : "outline"}
                  className="w-full justify-center gap-2"
                  onClick={() => {}}
                >
                  {plan.cta}
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* FAQ */}
      <Section background="gray" id="faq">
        <SectionTitle
          badge="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about pricing, plans, and getting started."
        />
        <div className="mx-auto mt-16 max-w-3xl">
          {FAQ_CATEGORIES[0].items.concat(FAQ_CATEGORIES[3].items).map((item) => (
            <div key={item.question} className="border-b border-editorial-clay/30 py-6 last:border-b-0">
              <h3 className="font-serif text-lg font-medium text-editorial-charcoal">{item.question}</h3>
              <p className="mt-2 text-sm text-editorial-stone">{item.answer}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-editorial-charcoal py-20 md:py-28">
        <Container className="text-center">
          <h2 className="font-serif text-4xl font-medium text-editorial-warm sm:text-5xl">
            Start Your Free Trial Today
          </h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">
            No credit card required. Full access to all features for 14 days.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button variant="secondary" className="bg-editorial-warm text-editorial-charcoal hover:bg-editorial-ivory">
              Start Free Trial
            </Button>
            <Button variant="outline" className="border-editorial-clay/30 text-editorial-clay hover:bg-white/5">
              Contact Sales
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
