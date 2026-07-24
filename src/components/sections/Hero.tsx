"use client";

import { motion } from "framer-motion";
import { HERO } from "@/constants";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import Container from "../ui/Container";
import HeroBackground from "../ui/HeroBackground";
import { FiArrowRight } from "react-icons/fi";
import { fadeUp, fadeIn } from "@/lib/animations";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <HeroBackground />

      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeUp}>
            <Badge variant="accent">{HERO.badge}</Badge>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="mt-8 font-serif text-5xl font-medium leading-[1.1] tracking-tight text-editorial-charcoal sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {HERO.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-2xl mx-auto text-base leading-relaxed text-editorial-stone sm:text-lg"
          >
            {HERO.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button as="link" href="/demo" variant="primary" size="lg" className="gap-2">
              {HERO.ctaPrimary}
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button as="link" href="/watch" variant="outline" size="lg">
              {HERO.ctaSecondary}
            </Button>
          </motion.div>

          {/* Trust indicator */}
          <motion.p
            variants={fadeIn}
            className="mt-14 text-xs text-editorial-stone/50 tracking-[0.15em] uppercase"
          >
            Trusted by 500+ enterprise teams worldwide
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}
