"use client";

import { motion } from "framer-motion";
import { STATISTICS } from "@/constants";
import Section from "../layout/Section";
import StatCard from "../ui/StatCard";
import { staggerContainer } from "@/lib/animations";

export default function Statistics() {
  return (
    <Section background="blue" id="statistics">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {STATISTICS.map((stat, index) => (
          <StatCard key={stat.label} stat={stat} index={index} />
        ))}
      </motion.div>
    </Section>
  );
}
