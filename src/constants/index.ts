import type {
  NavLink,
  FooterColumn,
  FeatureItem,
  StatItem,
  TestimonialItem,
  FAQItem,
  StepItem,
  SolutionItem,
} from "@/types";
import {
  FiShield,
  FiUsers,
  FiZap,
  FiBarChart2,
  FiGlobe,
  FiLayers,
  FiAward,
  FiTrendingUp,
  FiClock,
  FiHeadphones,
  FiLock,
  FiSettings,
} from "react-icons/fi";

// ─── Navigation ──────────────────────────────────────

export const NAV_LINKS: NavLink[] = [
  { label: "Features", href: "/#features" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Blog", href: "/blog" },
      { label: "Documentation", href: "/docs" },
      { label: "Integrations", href: "/integrations" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ─── Hero ─────────────────────────────────────────────

export const HERO = {
  badge: "Catalyst B2B",
  title: "Transform Your Workforce with Enterprise-Grade Learning",
  subtitle:
    "Empower your organization with AI-driven learning paths, real-time skill tracking, and a platform trusted by Fortune 500 companies worldwide.",
  ctaPrimary: "Request a Demo",
  ctaSecondary: "Watch Overview",
} as const;

// ─── Trusted Companies ────────────────────────────────

export const TRUSTED_COMPANIES = [
  { name: "TechCorp", width: 140 },
  { name: "InnovateLabs", width: 160 },
  { name: "DataFlow", width: 130 },
  { name: "CloudPeak", width: 150 },
  { name: "NexGen", width: 120 },
  { name: "StrataSys", width: 145 },
];

// ─── Enterprise Overview ──────────────────────────────

export const ENTERPRISE_OVERVIEW = {
  badge: "Enterprise Overview",
  title: "Built for Organizations That Scale",
  subtitle:
    "Catalyst B2B provides a comprehensive learning management solution designed for the unique needs of large organizations. From onboarding to leadership development, we help you build a culture of continuous growth.",
  features: [
    "AI-powered personalized learning paths for every employee",
    "Real-time analytics and skills gap analysis",
    "Integration with your existing HR and LMS systems",
    "Enterprise-grade security and compliance",
  ],
};

// ─── Features ─────────────────────────────────────────

export const FEATURES: FeatureItem[] = [
  {
    icon: FiZap,
    title: "AI-Powered Learning",
    description:
      "Personalized learning paths adapt to each employee's role, skill level, and career goals using advanced AI algorithms.",
  },
  {
    icon: FiBarChart2,
    title: "Advanced Analytics",
    description:
      "Comprehensive dashboards provide real-time insights into learning progress, skill gaps, and ROI across your organization.",
  },
  {
    icon: FiShield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified with enterprise-grade encryption, SSO, and role-based access controls to protect your data.",
  },
  {
    icon: FiUsers,
    title: "Team Collaboration",
    description:
      "Foster knowledge sharing with collaborative workspaces, discussion forums, and peer learning groups.",
  },
  {
    icon: FiGlobe,
    title: "Global Scale",
    description:
      "Deploy across multiple regions with support for 40+ languages, local data residency, and distributed content delivery.",
  },
  {
    icon: FiLayers,
    title: "Custom Content",
    description:
      "Upload and manage your proprietary content with our powerful authoring tools and content management system.",
  },
];

// ─── Benefits ─────────────────────────────────────────

export const BENEFITS: FeatureItem[] = [
  {
    icon: FiTrendingUp,
    title: "45% Faster Onboarding",
    description:
      "New hires reach full productivity 45% faster with personalized onboarding paths and automated training workflows.",
  },
  {
    icon: FiAward,
    title: "85% Skill Retention",
    description:
      "Our AI-powered spaced repetition and practical assessments boost long-term skill retention to over 85%.",
  },
  {
    icon: FiClock,
    title: "60% Time Saved",
    description:
      "Automate course assignments, reporting, and compliance tracking to save your L&D team up to 60% of their time.",
  },
  {
    icon: FiHeadphones,
    title: "24/7 Premium Support",
    description:
      "Dedicated account managers and 24/7 technical support ensure your organization gets the help it needs, when it needs it.",
  },
];

// ─── Statistics ───────────────────────────────────────

export const STATISTICS: StatItem[] = [
  { value: "500+", label: "Enterprise Clients" },
  { value: "2M+", label: "Learners Trained" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "40+", label: "Languages Supported" },
];

// ─── Enterprise Solutions ─────────────────────────────

export const SOLUTIONS: SolutionItem[] = [
  {
    icon: FiSettings,
    title: "Onboarding & Ramp-Up",
    description:
      "Accelerate time-to-productivity with structured onboarding programs tailored to every role.",
    features: [
      "Role-specific learning paths",
      "Mentor assignment",
      "Progress tracking",
      "Automated checkpoints",
    ],
  },
  {
    icon: FiTrendingUp,
    title: "Leadership Development",
    description:
      "Develop your next generation of leaders with targeted programs and executive coaching.",
    features: [
      "Leadership assessments",
      "Executive coaching",
      "Peer learning groups",
      "Capstone projects",
    ],
  },
  {
    icon: FiLock,
    title: "Compliance Training",
    description:
      "Ensure organization-wide compliance with automated tracking and reporting.",
    features: [
      "Automated assignments",
      "Deadline tracking",
      "Audit-ready reports",
      "Policy updates",
    ],
  },
  {
    icon: FiAward,
    title: "Skills Transformation",
    description:
      "Future-proof your workforce with targeted upskilling and reskilling initiatives.",
    features: [
      "Skills gap analysis",
      "Custom learning paths",
      "Certification prep",
      "Progress analytics",
    ],
  },
];

// ─── Process / How It Works ───────────────────────────

export const PROCESS_STEPS: StepItem[] = [
  {
    stepNumber: 1,
    title: "Assess Your Needs",
    description:
      "Our team works with your L&D leaders to understand your organization's goals, current capabilities, and desired outcomes.",
  },
  {
    stepNumber: 2,
    title: "Customize Your Platform",
    description:
      "We tailor the platform to your brand, integrate with your existing systems, and configure learning paths for your teams.",
  },
  {
    stepNumber: 3,
    title: "Launch & Onboard",
    description:
      "Roll out the platform to your organization with guided onboarding, training sessions, and dedicated support.",
  },
  {
    stepNumber: 4,
    title: "Optimize & Scale",
    description:
      "Continuously improve with real-time analytics, employee feedback, and regular check-ins with your account team.",
  },
];

// ─── Testimonials ─────────────────────────────────────

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Catalyst has transformed how we approach learning at scale. The AI-driven personalization has improved our team's skill development speed by 3x.",
    name: "Sarah Chen",
    role: "VP of Learning & Development",
    company: "TechCorp International",
    initials: "SC",
  },
  {
    quote:
      "The analytics and reporting capabilities are unmatched. We now have complete visibility into our workforce's skills development across 15 countries.",
    name: "Marcus Rodriguez",
    role: "Chief People Officer",
    company: "InnovateLabs Global",
    initials: "MR",
  },
  {
    quote:
      "Implementation was seamless. The team understood our complex requirements and delivered a solution that exceeded our expectations.",
    name: "Emily Thompson",
    role: "Director of Talent Development",
    company: "DataFlow Enterprises",
    initials: "ET",
  },
];

// ─── FAQ ──────────────────────────────────────────────

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How does Catalyst integrate with our existing systems?",
    answer:
      "Catalyst offers seamless integration with major HRIS, LMS, and SSO providers including Workday, SAP SuccessFactors, Okta, and Azure AD. Our API-first architecture ensures smooth data synchronization across your tech stack.",
  },
  {
    question: "What level of security and compliance does the platform offer?",
    answer:
      "We maintain SOC 2 Type II certification, GDPR compliance, and data encryption at rest and in transit. Our platform supports enterprise-grade security features including role-based access control, audit logging, and custom data retention policies.",
  },
  {
    question: "Can we customize learning paths for different roles and departments?",
    answer:
      "Absolutely. Our AI-powered platform allows you to create role-specific learning paths with custom content, assessments, and milestones. You can mix our library of 10,000+ courses with your proprietary content for a fully tailored experience.",
  },
  {
    question: "What kind of support do enterprise clients receive?",
    answer:
      "Enterprise clients receive a dedicated account manager, priority technical support 24/7, and a 99.9% uptime SLA. We also provide personalized onboarding, regular business reviews, and access to our customer success team.",
  },
  {
    question: "How do you measure learning ROI and effectiveness?",
    answer:
      "Our advanced analytics dashboard tracks key metrics including course completion rates, skill acquisition, assessment scores, and time-to-competency. We provide customizable reports that correlate learning activities with business outcomes.",
  },
  {
    question: "What is the typical implementation timeline for enterprise clients?",
    answer:
      "Most enterprise implementations are completed within 4-8 weeks, depending on the complexity of integrations and content migration. Our dedicated onboarding team works closely with your stakeholders to ensure a smooth transition.",
  },
];

// ─── CTA Banner ───────────────────────────────────────

export const CTA_BANNER = {
  title: "Ready to Transform Your Enterprise Learning?",
  subtitle:
    "Join 500+ leading companies that trust Catalyst B2B to power their workforce development.",
  ctaPrimary: "Request a Demo",
  ctaSecondary: "Contact Sales",
};

// ─── Footer ───────────────────────────────────────────

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Platform",
    links: [
      { label: "Overview", href: "/" },
      { label: "Features", href: "/#features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Integrations", href: "/integrations" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Documentation", href: "/docs" },
      { label: "Help Center", href: "/docs" },
      { label: "API Reference", href: "/docs" },
      { label: "Resources Hub", href: "/resources" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Enterprise", href: "/#enterprise" },
      { label: "Mid-Market", href: "/pricing" },
      { label: "Small Business", href: "/pricing" },
      { label: "Education", href: "/#solutions" },
      { label: "Government", href: "/security" },
    ],
  },
];

export const FOOTER = {
  description:
    "Catalyst B2B is the leading AI-powered learning platform for organizations that want to build a culture of continuous growth and development.",
  copyright: `© ${new Date().getFullYear()} Catalyst B2B. All rights reserved.`,
} as const;
