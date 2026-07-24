"use client";

import { motion } from "framer-motion";
import { BENEFITS } from "@/constants";
import Section from "../layout/Section";
import SectionTitle from "../ui/SectionTitle";
import FeatureCard from "../ui/FeatureCard";
import { staggerContainer } from "@/lib/animations";

export default function Benefits() {
  return (
    <Section background="gray" id="benefits">
      <SectionTitle
        badge="Why Catalyst B2B"
        title="Proven Results for Enterprise Teams"
        subtitle="Organizations that choose Catalyst B2B see measurable improvements in learning outcomes and operational efficiency."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {BENEFITS.map((benefit, index) => (
          <FeatureCard key={benefit.title} feature={benefit} index={index} />
        ))}
      </motion.div>
    </Section>
  );
}
