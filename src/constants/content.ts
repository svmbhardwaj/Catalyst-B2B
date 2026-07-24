import type { PricingPlan, TeamMember, Integration, SecurityFeature, BlogPost, FAQCategory } from "@/types";
import { FiShield, FiLock, FiServer, FiGlobe, FiUsers, FiClipboard, FiActivity, FiCloud } from "react-icons/fi";

// ─── Pricing Plans ────────────────────────────────────

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    description: "Perfect for growing teams getting started with enterprise learning.",
    price: "$0",
    period: "/month",
    highlighted: false,
    features: [
      "Up to 50 active learners",
      "Core learning paths",
      "Basic analytics dashboard",
      "Email support",
      "Standard integrations",
      "1 workspace",
    ],
    cta: "Get Started Free",
  },
  {
    name: "Business",
    description: "For organizations scaling their workforce development initiatives.",
    price: "$149",
    period: "/month",
    highlighted: true,
    badge: "Most Popular",
    features: [
      "Up to 500 active learners",
      "AI-powered learning paths",
      "Advanced analytics & reporting",
      "Priority email & chat support",
      "All integrations",
      "Unlimited workspaces",
      "Custom branding",
      "API access",
    ],
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    description: "For large organizations with complex learning and compliance needs.",
    price: "Custom",
    period: "",
    highlighted: false,
    features: [
      "Unlimited active learners",
      "Full AI suite & custom models",
      "Enterprise analytics & BI tools",
      "24/7 dedicated support & CSM",
      "Custom integrations & SSO",
      "Unlimited workspaces & regions",
      "White-label & custom branding",
      "SOC 2 Type II & GDPR compliance",
      "On-premise deployment option",
      "SLA guarantee (99.9% uptime)",
    ],
    cta: "Contact Sales",
  },
];

// ─── FAQ Categories ───────────────────────────────────

export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    category: "General",
    items: [
      {
        question: "What is Catalyst B2B?",
        answer: "Catalyst B2B is an AI-powered learning management platform designed for organizations that want to build a culture of continuous growth. It provides personalized learning paths, real-time skill tracking, and comprehensive analytics for enterprise teams.",
      },
      {
        question: "How is Catalyst different from other LMS platforms?",
        answer: "Unlike traditional LMS platforms, Catalyst uses AI to create personalized learning experiences for every employee. Our platform adapts to individual skill levels, learning speeds, and career goals while providing enterprise-grade security and analytics that legacy systems can't match.",
      },
    ],
  },
  {
    category: "Security & Compliance",
    items: [
      {
        question: "Is Catalyst SOC 2 compliant?",
        answer: "Yes, Catalyst maintains SOC 2 Type II certification. We undergo rigorous annual audits to ensure our security controls meet the highest standards. Our compliance framework covers security, availability, processing integrity, confidentiality, and privacy.",
      },
      {
        question: "How is data encrypted?",
        answer: "All data is encrypted at rest using AES-256 encryption and in transit using TLS 1.3. We also support customer-managed encryption keys (CMEK) for Enterprise customers who require additional control over their data.",
      },
    ],
  },
  {
    category: "Integrations",
    items: [
      {
        question: "Which HRIS systems do you integrate with?",
        answer: "Catalyst integrates with major HRIS platforms including Workday, SAP SuccessFactors, BambooHR, Rippling, and Gusto. Our integration syncs employee data, organizational hierarchy, and department changes in real-time.",
      },
      {
        question: "Can I build custom integrations?",
        answer: "Yes! We provide a comprehensive REST API and webhooks for building custom integrations. Enterprise customers also get access to our API documentation, SDK samples, and dedicated integration engineering support.",
      },
    ],
  },
  {
    category: "Support",
    items: [
      {
        question: "What support options are available?",
        answer: "Starter plans include email support with a 24-hour response time. Business plans add priority chat support with a 4-hour response time. Enterprise plans include 24/7 phone and chat support with a dedicated Customer Success Manager and a 1-hour critical response SLA.",
      },
      {
        question: "Do you offer onboarding assistance?",
        answer: "Yes, every plan includes guided onboarding. Business plans include a dedicated onboarding specialist, and Enterprise plans include a full implementation team that handles data migration, integration setup, and custom configuration.",
      },
    ],
  },
];

// ─── Team Members ─────────────────────────────────────

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Alexandra Chen",
    role: "Chief Executive Officer",
    bio: "Former VP of Learning at a Fortune 100 company with 20+ years in enterprise education technology.",
    initials: "AC",
  },
  {
    name: "Marcus Rivera",
    role: "Chief Technology Officer",
    bio: "Previously led engineering teams at major EdTech platforms. Deep expertise in AI/ML and scalable infrastructure.",
    initials: "MR",
  },
  {
    name: "Sarah Thompson",
    role: "VP of Product",
    bio: "Product leader who has launched 10+ enterprise SaaS products used by millions worldwide.",
    initials: "ST",
  },
  {
    name: "David Park",
    role: "Head of Customer Success",
    bio: "Built and scaled customer success organizations at multiple high-growth B2B SaaS companies.",
    initials: "DP",
  },
  {
    name: "Priya Sharma",
    role: "Chief Revenue Officer",
    bio: "Enterprise sales leader with a track record of driving growth from $5M to $200M+ ARR.",
    initials: "PS",
  },
  {
    name: "James Wilson",
    role: "Head of Security & Compliance",
    bio: "CISSP-certified security professional with deep expertise in enterprise compliance frameworks.",
    initials: "JW",
  },
];

// ─── Integrations ─────────────────────────────────────

export const INTEGRATIONS: Integration[] = [
  { name: "Workday", description: "Sync employee data, roles, and organizational changes automatically.", category: "HRIS", logo: "WD", docsUrl: "#", featured: true },
  { name: "SAP SuccessFactors", description: "Bi-directional integration for unified people and learning data.", category: "HRIS", logo: "SF", docsUrl: "#", featured: true },
  { name: "BambooHR", description: "Seamless employee provisioning and learning assignment sync.", category: "HRIS", logo: "BB", docsUrl: "#", featured: false },
  { name: "Okta", description: "Single sign-on with automated user provisioning and deprovisioning.", category: "SSO", logo: "OK", docsUrl: "#", featured: true },
  { name: "Azure AD", description: "Enterprise SSO with conditional access and MFA support.", category: "SSO", logo: "AZ", docsUrl: "#", featured: true },
  { name: "Google Workspace", description: "SSO integration with automatic user sync from Google Directory.", category: "SSO", logo: "GW", docsUrl: "#", featured: false },
  { name: "Slack", description: "Receive learning notifications, reminders, and updates directly in Slack.", category: "Productivity", logo: "SL", docsUrl: "#", featured: true },
  { name: "Salesforce", description: "Map learning completion to Salesforce certifications and skills.", category: "CRM", logo: "SF", docsUrl: "#", featured: false },
  { name: "Zoom", description: "Schedule and manage live training sessions with automatic recording.", category: "Video", logo: "ZM", docsUrl: "#", featured: false },
  { name: "Tableau", description: "Export learning analytics to Tableau for custom dashboarding.", category: "Analytics", logo: "TB", docsUrl: "#", featured: false },
];

// ─── Security Features ────────────────────────────────

export const SECURITY_FEATURES: SecurityFeature[] = [
  { title: "SOC 2 Type II Certified", description: "Annual third-party audits verify our security controls meet the highest standards for data protection and operational excellence.", icon: FiShield },
  { title: "End-to-End Encryption", description: "AES-256 encryption at rest and TLS 1.3 in transit. Enterprise customers can enable customer-managed encryption keys.", icon: FiLock },
  { title: "Infrastructure Security", description: "Hosted on AWS with SOC 2, ISO 27001, and FedRAMP compliance. Multi-region deployment with automatic failover.", icon: FiServer },
  { title: "Data Residency", description: "Choose data storage regions across North America, Europe, Asia-Pacific, and South America to meet local regulatory requirements.", icon: FiGlobe },
  { title: "Access Control", description: "Role-based access control (RBAC) with granular permissions, SSO/SAML, SCIM provisioning, and multi-factor authentication.", icon: FiUsers },
  { title: "Audit Logging", description: "Comprehensive audit trail of all user and system activities with 12-month retention and exportable reports.", icon: FiClipboard },
  { title: "Compliance Management", description: "GDPR, CCPA, and HIPAA compliance with automated compliance reporting and data subject request handling.", icon: FiActivity },
  { title: "Disaster Recovery", description: "Automated backups with point-in-time recovery, multi-region redundancy, and a 99.9% uptime SLA for Enterprise plans.", icon: FiCloud },
];

// ─── Blog Posts (static fallback) ─────────────────────

export const BLOG_POSTS: (Pick<BlogPost, "slug" | "title" | "excerpt" | "author" | "publishedAt" | "readingTime" | "category" | "tags">)[] = [
  {
    slug: "future-of-enterprise-learning-2024",
    title: "The Future of Enterprise Learning: AI, Personalization, and Scalability",
    excerpt: "Explore how artificial intelligence is reshaping corporate learning and development, and what forward-thinking organizations are doing to stay ahead.",
    author: { name: "Alexandra Chen", role: "CEO", avatar: "", initials: "AC" },
    publishedAt: "2024-12-15T10:00:00Z",
    readingTime: 8,
    category: "Industry Trends",
    tags: ["AI", "Enterprise Learning", "Future of Work"],
  },
  {
    slug: "building-effective-learning-paths",
    title: "Building Effective Learning Paths: A Guide for L&D Leaders",
    excerpt: "Learn how to design and implement learning paths that drive real skill development and measurable business outcomes.",
    author: { name: "Sarah Thompson", role: "VP of Product", avatar: "", initials: "ST" },
    publishedAt: "2024-11-28T10:00:00Z",
    readingTime: 6,
    category: "Best Practices",
    tags: ["L&D", "Learning Paths", "Instructional Design"],
  },
  {
    slug: "measuring-learning-roi-analytics",
    title: "Measuring Learning ROI: From Metrics to Business Impact",
    excerpt: "A comprehensive framework for connecting learning outcomes to business results using advanced analytics and reporting.",
    author: { name: "David Park", role: "Head of Customer Success", avatar: "", initials: "DP" },
    publishedAt: "2024-11-10T10:00:00Z",
    readingTime: 10,
    category: "Analytics",
    tags: ["ROI", "Analytics", "Metrics"],
  },
  {
    slug: "compliance-training-automation",
    title: "Compliance Training Automation: Saving Time Without Sacrificing Quality",
    excerpt: "How automated compliance training workflows can reduce administrative overhead while improving audit readiness.",
    author: { name: "James Wilson", role: "Head of Security & Compliance", avatar: "", initials: "JW" },
    publishedAt: "2024-10-22T10:00:00Z",
    readingTime: 7,
    category: "Compliance",
    tags: ["Compliance", "Automation", "Training"],
  },
  {
    slug: "enterprise-lms-vs-traditional-training",
    title: "Enterprise LMS vs Traditional Training: Why Modern Organizations Are Making the Switch",
    excerpt: "A data-driven comparison of traditional training methods versus modern LMS platforms and the impact on employee development.",
    author: { name: "Priya Sharma", role: "CRO", avatar: "", initials: "PS" },
    publishedAt: "2024-10-05T10:00:00Z",
    readingTime: 5,
    category: "Industry Trends",
    tags: ["LMS", "Training", "Enterprise"],
  },
  {
    slug: "leadership-development-digital-age",
    title: "Leadership Development in the Digital Age: New Approaches for a New Era",
    excerpt: "Discover how forward-looking organizations are reimagining leadership development programs for the digital-first workplace.",
    author: { name: "Alexandra Chen", role: "CEO", avatar: "", initials: "AC" },
    publishedAt: "2024-09-18T10:00:00Z",
    readingTime: 9,
    category: "Leadership",
    tags: ["Leadership", "Development", "Digital Transformation"],
  },
];

// ─── Company Values ───────────────────────────────────

export const COMPANY_VALUES = [
  {
    title: "Innovation First",
    description: "We continuously push the boundaries of what's possible in enterprise learning through cutting-edge AI and thoughtful product design.",
  },
  {
    title: "Customer Obsession",
    description: "Every decision we make starts with understanding our customers' needs and delivering measurable value to their organizations.",
  },
  {
    title: "Security & Trust",
    description: "We treat customer data with the highest level of care and maintain rigorous security standards across everything we build.",
  },
];

// ─── Resources Hub ────────────────────────────────────

export const RESOURCE_ITEMS = [
  {
    type: "Whitepaper",
    title: "The State of Enterprise Learning 2024",
    description: "Comprehensive research report on trends, challenges, and opportunities in enterprise learning and development.",
    duration: "20 min read",
  },
  {
    type: "Case Study",
    title: "How TechCorp Reduced Onboarding Time by 45%",
    description: "Learn how a Fortune 500 company transformed their onboarding process using AI-powered learning paths.",
    duration: "12 min read",
  },
  {
    type: "Guide",
    title: "Enterprise LMS Evaluation Checklist",
    description: "A practical framework for evaluating and selecting the right learning management system for your organization.",
    duration: "15 min read",
  },
  {
    type: "Webinar",
    title: "AI in Learning: From Hype to Reality",
    description: "Watch our on-demand webinar featuring industry experts discussing practical AI applications in corporate learning.",
    duration: "45 min watch",
  },
  {
    type: "Template",
    title: "Learning Path Design Template",
    description: "A ready-to-use template for designing role-specific learning paths that align with business objectives.",
    duration: "Download",
  },
  {
    type: "Report",
    title: "2024 Learning Analytics Benchmark Report",
    description: "Benchmark your organization's learning metrics against industry peers with data from 500+ enterprise teams.",
    duration: "25 min read",
  },
];
