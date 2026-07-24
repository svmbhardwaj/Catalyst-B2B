"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/constants";
import Section from "../layout/Section";
import SectionTitle from "../ui/SectionTitle";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

export default function Process() {
  return (
    <Section background="gray" id="how-it-works">
      <SectionTitle
        badge="How It Works"
        title="Your Journey to Enterprise Learning Excellence"
        subtitle="A proven four-step process to transform your organization's learning and development capabilities."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative mt-16 grid gap-12 md:grid-cols-4"
      >
        {/* Connector line (desktop) */}
        <div
          className="absolute top-6 left-6 right-6 hidden h-px bg-gradient-to-r from-editorial-clay/50 via-editorial-muted-blue/20 to-editorial-clay/50 md:block"
          aria-hidden="true"
        />

        {PROCESS_STEPS.map((step) => (
          <motion.div
            key={step.stepNumber}
            variants={staggerItem}
            className="relative flex flex-col items-center text-center"
          >
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full text-lg font-serif text-editorial-charcoal",
                "bg-editorial-cream shadow-sm"
              )}
            >
              {step.stepNumber}
            </div>

            <div className="mt-6">
              <h3 className="font-serif text-xl font-medium text-editorial-charcoal">{step.title}</h3>
              <p className="mt-3 text-sm/6 leading-relaxed text-editorial-stone max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
