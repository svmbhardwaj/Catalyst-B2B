import type { Metadata } from "next";

// ─── Defaults ─────────────────────────────────────────

export const DEFAULT_SITE_NAME = "Catalyst B2B";
export const DEFAULT_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const DEFAULT_DESCRIPTION =
  "Enterprise-grade learning platform powered by AI. Transform your workforce with personalized learning paths, real-time skill tracking, and a platform trusted by Fortune 500 companies worldwide.";

// ─── Metadata Helpers ────────────────────────────────

interface SEOProps {
  title: string;
  description?: string;
  path?: string;
  ogImage?: string;
  publishedAt?: string;
  author?: string;
  keywords?: string[];
  noIndex?: boolean;
}

/**
 * Generates a consistent `Metadata` object for any page.
 *
 * @example
 * ```ts
 * export const metadata = generateMetadata({
 *   title: "Pricing — Catalyst B2B",
 *   description: "Simple, transparent pricing for teams of all sizes.",
 *   path: "/pricing",
 * });
 * ```
 */
export function generateMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "",
  ogImage,
  publishedAt,
  author,
  keywords,
  noIndex = false,
}: SEOProps): Metadata {
  const url = `${DEFAULT_SITE_URL}${path}`;
  const siteName = DEFAULT_SITE_NAME;

  return {
    title,
    description,
    keywords: keywords?.join(", "),
    authors: author ? [{ name: author }] : undefined,
    metadataBase: new URL(DEFAULT_SITE_URL),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: publishedAt ? "article" : "website",
      ...(publishedAt && { article: { publishedTime: publishedAt } }),
      ...(ogImage && {
        images: [{ url: ogImage, width: 1200, height: 630 }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}

// ─── JSON-LD Helpers ─────────────────────────────────

/**
 * Generates a JSON-LD script tag string for schemas.
 *
 * @example
 * ```tsx
 * <script
 *   type="application/ld+json"
 *   dangerouslySetInnerHTML={{
 *     __html: jsonLd({
 *       "@context": "https://schema.org",
 *       "@type": "Organization",
 *       name: "Catalyst B2B",
 *     }),
 *   }}
 * />
 * ```
 */
export function jsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data);
}

/** Organization schema snippet */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: DEFAULT_SITE_NAME,
    url: DEFAULT_SITE_URL,
    description: DEFAULT_DESCRIPTION,
    foundingDate: "2024",
    sameAs: [
      "https://twitter.com/catalystb2b",
      "https://linkedin.com/company/catalystb2b",
    ],
  };
}

/** WebApplication schema snippet */
export function webApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: DEFAULT_SITE_NAME,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    description: DEFAULT_DESCRIPTION,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

/** BreadcrumbList schema snippet */
export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${DEFAULT_SITE_URL}${item.href}`,
    })),
  };
}
