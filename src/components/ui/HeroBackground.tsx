"use client";

import { useScroll, useTransform, motion } from "framer-motion";

export default function HeroBackground() {
  const { scrollY } = useScroll();

  // Parallax transforms — each shape moves at a different speed and direction
  const shape1Y = useTransform(scrollY, [0, 600], [0, -30]);
  const shape2Y = useTransform(scrollY, [0, 600], [0, 20]);
  const shape3Y = useTransform(scrollY, [0, 600], [0, -15]);
  const shape1X = useTransform(scrollY, [0, 600], [0, 10]);
  const shape2X = useTransform(scrollY, [0, 600], [0, -8]);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Warm gradient orbs */}
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 h-[700px] w-[900px] rounded-full bg-gradient-to-b from-editorial-cream/80 to-transparent blur-3xl" />
      <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-editorial-ivory/60 blur-3xl" />
      <div className="absolute -bottom-48 -left-48 h-[600px] w-[600px] rounded-full bg-editorial-beige/40 blur-3xl" />

      {/* Subtle dot grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.02]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="hero-dot-grid"
            x={0}
            y={0}
            width={32}
            height={32}
            patternUnits="userSpaceOnUse"
          >
            <circle cx={2} cy={2} r={0.8} fill="#2d2a24" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-dot-grid)" />
      </svg>

      {/* Decorative floating shapes with parallax */}
      <motion.svg
        className="absolute top-32 left-[8%] h-16 w-16 opacity-[0.04]"
        viewBox="0 0 64 64"
        aria-hidden="true"
        style={{ y: shape1Y, x: shape1X }}
      >
        <circle cx="32" cy="32" r="30" stroke="#2d2a24" strokeWidth="0.5" fill="none" />
        <circle cx="32" cy="32" r="20" stroke="#2d2a24" strokeWidth="0.5" fill="none" />
      </motion.svg>

      <motion.svg
        className="absolute top-48 right-[12%] h-24 w-24 opacity-[0.03]"
        viewBox="0 0 96 96"
        aria-hidden="true"
        style={{ y: shape2Y, x: shape2X }}
      >
        <rect x="8" y="8" width="80" height="80" rx="16" stroke="#2d2a24" strokeWidth="0.5" fill="none" />
      </motion.svg>

      <motion.svg
        className="absolute bottom-32 left-[15%] h-12 w-12 opacity-[0.03]"
        viewBox="0 0 48 48"
        aria-hidden="true"
        style={{ y: shape3Y }}
      >
        <polygon points="24,4 44,44 4,44" stroke="#2d2a24" strokeWidth="0.5" fill="none" />
      </motion.svg>
    </div>
  );
}
