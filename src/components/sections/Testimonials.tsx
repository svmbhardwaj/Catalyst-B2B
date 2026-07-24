"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/constants";
import Section from "../layout/Section";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

export default function Testimonials() {
  return (
    <Section background="white" id="testimonials">
      <SectionTitle
        badge="Testimonials"
        title="Trusted by Industry Leaders"
        subtitle="Hear from learning and development leaders who have transformed their organizations with Catalyst B2B."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-16 grid gap-8 md:grid-cols-3"
      >
        {TESTIMONIALS.map((testimonial) => (
          <motion.div key={testimonial.name} variants={staggerItem}>
            <Card hover padding="lg" className="flex h-full flex-col">
              <div className="mb-2 text-3xl font-serif leading-none text-editorial-clay" aria-hidden="true">
                &ldquo;
              </div>
              <blockquote className="flex-1">
                <p className="text-sm/6 leading-relaxed text-editorial-stone">
                  {testimonial.quote}
                </p>
              </blockquote>
              <div className="mt-8 flex items-center gap-4 border-t border-editorial-clay/30 pt-6">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium text-editorial-warm",
                    "bg-editorial-charcoal"
                  )}
                  aria-hidden="true"
                >
                  {testimonial.initials}
                </div>
                <div>
                  <p className="text-sm font-medium text-editorial-charcoal">{testimonial.name}</p>
                  <p className="text-xs text-editorial-stone">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
