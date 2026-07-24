import type { ReactNode, ComponentType } from "react";

// ─── Design Tokens ────────────────────────────────────

/** Supported button visual variants */
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

/** Supported button sizes */
export type ButtonSize = "sm" | "md" | "lg";

/** Supported section background variants */
export type SectionBackground = "white" | "gray" | "blue";

/** Supported badge visual variants */
export type BadgeVariant = "default" | "outline" | "accent";

// ─── Shared Content Types ────────────────────────────

/** An item with an icon, title, and description (used for Features, Benefits, etc.) */
export interface FeatureItem {
  icon: ComponentType<{ className?: string; size?: number }>;
  title: string;
  description: string;
}

/** Statistics display item */
export interface StatItem {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
}

/** Testimonial card data */
export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  avatar?: string;
}

/** FAQ Q&A pair */
export interface FAQItem {
  question: string;
  answer: string;
}

/** Process step */
export interface StepItem {
  stepNumber: number;
  title: string;
  description: string;
}

/** Enterprise solution card data */
export interface SolutionItem {
  icon: ComponentType<{ className?: string; size?: number }>;
  title: string;
  description: string;
  features: string[];
}

/** Blog post metadata */
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: Author;
  publishedAt: string;
  readingTime: number;
  category: string;
  tags: string[];
  coverImage?: string;
}

/** Author profile */
export interface Author {
  name: string;
  role: string;
  avatar: string;
  initials: string;
}

/** Pricing plan tier */
export interface PricingPlan {
  name: string;
  description: string;
  price: string;
  period: string;
  highlighted: boolean;
  features: string[];
  cta: string;
  badge?: string;
}

/** FAQ category for the FAQ page */
export interface FAQCategory {
  category: string;
  items: FAQItem[];
}

/** Integration partner item */
export interface Integration {
  name: string;
  description: string;
  category: string;
  logo: string;
  docsUrl: string;
  featured: boolean;
}

/** Security feature item */
export interface SecurityFeature {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string; size?: number }>;
}

/** Team member profile */
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

/** Navigation link with optional children */
export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

// ─── Component Props ─────────────────────────────────

export interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

export interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: SectionBackground;
}

export interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
  badge?: string;
}

export interface FeatureCardProps {
  feature: FeatureItem;
  index?: number;
}

export interface StatCardProps {
  stat: StatItem;
  index?: number;
}

export interface AvatarProps {
  src?: string;
  initials: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export interface TabItem {
  label: string;
  value: string;
  content: ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  defaultTab?: string;
  className?: string;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose?: () => void;
  duration?: number;
}

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

// ─── Utility ─────────────────────────────────────────

export type ClassValue = string | false | null | undefined;
