"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { FeatureCardProps } from "@/types";
import { staggerItem } from "@/lib/animations";

export default function FeatureCard({ feature }: FeatureCardProps) {
  const IconComponent = feature.icon;

  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "group rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-8 transition-all duration-400",
        "hover:shadow-[0_8px_32px_rgba(45,42,36,0.06)] hover:-translate-y-1",
        "md:p-10"
      )}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-editorial-ivory text-editorial-stone transition-all duration-300 group-hover:bg-editorial-beige group-hover:text-editorial-charcoal group-hover:scale-105">
        <IconComponent className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="font-serif text-xl font-medium text-editorial-charcoal">{feature.title}</h3>
      <p className="mt-3 leading-relaxed text-editorial-stone text-sm/6">{feature.description}</p>
    </motion.div>
  );
}
