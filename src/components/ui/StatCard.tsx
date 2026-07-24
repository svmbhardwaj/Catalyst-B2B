"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { StatCardProps } from "@/types";
import { staggerItem } from "@/lib/animations";

export default function StatCard({ stat }: StatCardProps) {
  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-10 text-center",
        "shadow-[0_2px_12px_rgba(45,42,36,0.03)] hover:shadow-[0_8px_24px_rgba(45,42,36,0.05)] transition-all duration-300"
      )}
    >
      <span className="font-serif text-5xl font-medium tracking-tight text-editorial-charcoal sm:text-6xl">
        {stat.prefix}
        {stat.value}
        {stat.suffix}
      </span>
      <span className="mt-3 text-sm font-medium text-editorial-stone">
        {stat.label}
      </span>
    </motion.div>
  );
}
