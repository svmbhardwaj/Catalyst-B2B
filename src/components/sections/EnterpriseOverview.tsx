"use client";

import { motion } from "framer-motion";
import { ENTERPRISE_OVERVIEW } from "@/constants";
import Section from "../layout/Section";
import Button from "../ui/Button";
import EnterpriseIllustration from "../ui/EnterpriseIllustration";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { slideLeft, slideRight } from "@/lib/animations";

export default function EnterpriseOverview() {
  return (
    <Section background="gray" id="enterprise">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Content — shown first on mobile for visual hierarchy */}
        <motion.div
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="order-1"
        >
          <span className="inline-flex items-center rounded-full bg-editorial-ivory px-4 py-1.5 text-xs font-medium tracking-wider text-editorial-stone uppercase border border-editorial-clay/50">
            {ENTERPRISE_OVERVIEW.badge}
          </span>
          <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.15] tracking-tight text-editorial-charcoal sm:text-5xl lg:text-6xl">
            {ENTERPRISE_OVERVIEW.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-editorial-stone">
            {ENTERPRISE_OVERVIEW.subtitle}
          </p>

          <ul className="mt-8 space-y-4">
            {ENTERPRISE_OVERVIEW.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <FiCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-editorial-sage" aria-hidden="true" />
                <span className="text-base text-editorial-charcoal">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Button variant="primary" className="gap-2">
              Learn More About Our Platform
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </motion.div>

        {/* Illustration — shown second on mobile */}
        <motion.div
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="order-2"
        >
          <EnterpriseIllustration className="aspect-[4/3] w-full" />
        </motion.div>
      </div>
    </Section>
  );
}
