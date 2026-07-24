"use client";

import { motion } from "framer-motion";
import { FEATURES } from "@/constants";
import Section from "../layout/Section";
import SectionTitle from "../ui/SectionTitle";
import FeatureCard from "../ui/FeatureCard";
import { staggerContainer } from "@/lib/animations";

export default function Features() {
  return (
    <Section background="white" id="features">
      <SectionTitle
        badge="Platform Features"
        title="Everything You Need to Scale Learning"
        subtitle="A comprehensive suite of tools designed to transform how your organization learns and grows."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {FEATURES.map((feature, index) => (
          <FeatureCard key={feature.title} feature={feature} index={index} />
        ))}
      </motion.div>
    </Section>
  );
}
