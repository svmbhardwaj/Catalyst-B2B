"use client";

import Link from "next/link";
import type { ReactNode, AnchorHTMLAttributes } from "react";

// ─── Helpers ─────────────────────────────────────────

/**
 * Determines whether a given URL string is an external link.
 * External = starts with `http://`, `https://`, `mailto:`, `tel:`, or `//`.
 */
function isExternalUrl(href: string): boolean {
  return /^(https?:\/\/|mailto:|tel:|www\.)/.test(href);
}

/**
 * Determines whether a URL is a hash-anchor link (starts with #).
 */
function isHashAnchor(href: string): boolean {
  return href.startsWith("#");
}

// ─── Props ────────────────────────────────────────────

interface UniversalLinkBaseProps {
  children: ReactNode;
  /** The destination URL — internal (relative) or external (absolute) */
  href: string;
  /** Additional CSS class name(s) — logic-only, no preset styling */
  className?: string;
  /** Accessible label for screen readers */
  ariaLabel?: string;
}

type UniversalLinkProps = UniversalLinkBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children" | "className">;

// ─── Component ────────────────────────────────────────

/**
 * Universal link handler that automatically selects the correct rendering strategy:
 *
 * - **Internal routes** (e.g. `/pricing`, `/about`) → renders Next.js `<Link>` for
 *   client-side navigation with prefetching.
 * - **External URLs** (e.g. `https://example.com`) → renders a standard `<a>` tag
 *   with `target="_blank"` and `rel="noopener noreferrer"` for security.
 * - **Hash anchors** (e.g. `#features`) → renders a standard `<a>` for same-page
 *   smooth scrolling.
 *
 * @example
 * ```tsx
 * <UniversalLink href="/pricing">Pricing</UniversalLink>
 * <UniversalLink href="https://example.com">Docs</UniversalLink>
 * <UniversalLink href="#features">Skip to Features</UniversalLink>
 * ```
 */
export default function UniversalLink({
  children,
  href,
  className,
  ariaLabel,
  ...rest
}: UniversalLinkProps) {
  const isExternal = isExternalUrl(href);
  const isHash = isHashAnchor(href);

  // External URLs → plain anchor with security attributes
  if (isExternal || isHash) {
    return (
      <a
        href={href}
        className={className}
        aria-label={ariaLabel}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }

  // Internal routes → Next.js Link for client-side navigation
  return (
    <Link
      href={href}
      className={className}
      aria-label={ariaLabel}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </Link>
  );
}
