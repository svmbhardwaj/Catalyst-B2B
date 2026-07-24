import { Variants, Transition } from "framer-motion";

// Shared easing curve — smooth, elegant, editorial feel
export const easeOut = [0.25, 0.1, 0.25, 1] as const;

// Base transition
export const smoothTransition: Transition = {
  duration: 0.6,
  ease: easeOut,
};

// ─── Fade Up ─────────────────────────────────────────
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: easeOut },
  }),
};

// ─── Fade In ─────────────────────────────────────────
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.5, delay, ease: easeOut },
  }),
};

// ─── Slide from left ─────────────────────────────────
export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay, ease: easeOut },
  }),
};

// ─── Slide from right ────────────────────────────────
export const slideRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay, ease: easeOut },
  }),
};

// ─── Scale in ────────────────────────────────────────
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, delay, ease: easeOut },
  }),
};

// ─── Stagger container ───────────────────────────────
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
      ease: easeOut,
    },
  },
};

// ─── Stagger item ────────────────────────────────────
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
};

// ─── Viewport options ────────────────────────────────
export const viewportOnce = { once: true, margin: "-80px" as const };
