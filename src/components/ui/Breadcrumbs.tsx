"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import type { BreadcrumbsProps } from "@/types";
import { FiChevronRight } from "react-icons/fi";

/**
 * Breadcrumb navigation with structured data support.
 *
 * @example
 * ```tsx
 * <Breadcrumbs items={[
 *   { label: "Home", href: "/" },
 *   { label: "Pricing", href: "/pricing" },
 * ]} />
 * ```
 */
export default function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex items-center gap-1 text-sm", className)}
    >
      <ol className="flex items-center gap-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.label} className="flex items-center gap-1">
              {index > 0 && (
                <FiChevronRight
                  className="h-3.5 w-3.5 text-editorial-stone/40"
                  aria-hidden="true"
                />
              )}
              {isLast || !item.href ? (
                <span
                  className={cn(
                    "text-editorial-stone",
                    isLast && "font-medium text-editorial-charcoal"
                  )}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-editorial-stone/70 transition-colors hover:text-editorial-charcoal"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
