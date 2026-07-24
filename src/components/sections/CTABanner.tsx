"use client";

import { motion } from "framer-motion";
import { CTA_BANNER } from "@/constants";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { FiArrowRight } from "react-icons/fi";
import { fadeUp } from "@/lib/animations";

interface CTABannerProps {
  onRequestDemo?: () => void;
}

export default function CTABanner({ onRequestDemo }: CTABannerProps) {
  return (
    <section className="bg-editorial-charcoal py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-48 -right-48 h-[500px] w-[500px] rounded-full bg-white/[0.02] blur-3xl" />
        <div className="absolute -bottom-48 -left-48 h-[500px] w-[500px] rounded-full bg-editorial-muted-blue/[0.015] blur-3xl" />
      </div>

      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="mx-auto max-w-3xl text-center relative"
        >
          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-editorial-warm sm:text-5xl lg:text-6xl">
            {CTA_BANNER.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/60 max-w-2xl mx-auto">
            {CTA_BANNER.subtitle}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              variant="secondary"
              size="lg"
              className="bg-editorial-warm text-editorial-charcoal hover:bg-editorial-ivory gap-2"
              onClick={onRequestDemo}
            >
              {CTA_BANNER.ctaPrimary}
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-editorial-clay/30 text-editorial-clay hover:bg-white/5 hover:border-editorial-clay/60"
            >
              {CTA_BANNER.ctaSecondary}
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
