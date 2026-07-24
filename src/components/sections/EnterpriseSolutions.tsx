"use client";

import { motion } from "framer-motion";
import { SOLUTIONS } from "@/constants";
import Section from "../layout/Section";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { cn } from "@/lib/utils";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function EnterpriseSolutions() {
  return (
    <Section background="white" id="solutions">
      <SectionTitle
        badge="Enterprise Solutions"
        title="Solutions for Every Business Challenge"
        subtitle="Tailored programs designed to address your organization&apos;s most critical learning and development needs."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-16 grid gap-8 md:grid-cols-2"
      >
        {SOLUTIONS.map((solution) => {
          const IconComponent = solution.icon;
          return (
            <motion.div
              key={solution.title}
              variants={staggerItem}
              className={cn(
                "rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-8 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(45,42,36,0.06)] hover:-translate-y-1 md:p-10"
              )}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-editorial-ivory text-editorial-stone transition-colors duration-300 hover:bg-editorial-beige">
                <IconComponent className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-editorial-charcoal">{solution.title}</h3>
              <p className="mt-3 text-sm/6 leading-relaxed text-editorial-stone">{solution.description}</p>

              <ul className="mt-6 space-y-3">
                {solution.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <FiCheck className="h-3.5 w-3.5 flex-shrink-0 text-editorial-sage" aria-hidden="true" />
                    <span className="text-sm text-editorial-stone">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button variant="ghost" size="sm" className="gap-1.5">
                  Learn more
                  <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
