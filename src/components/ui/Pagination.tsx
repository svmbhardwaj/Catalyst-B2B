"use client";

import { cn } from "@/lib/utils";
import type { PaginationProps } from "@/types";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

/**
 * Accessible pagination with page number buttons and prev/next navigation.
 *
 * @example
 * ```tsx
 * <Pagination
 *   currentPage={1}
 *   totalPages={10}
 *   onPageChange={(page) => console.log(page)}
 * />
 * ```
 */
export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = generatePageNumbers(currentPage, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-center gap-1", className)}
    >
      {/* Previous */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-sm text-editorial-stone transition-colors hover:bg-editorial-ivory hover:text-editorial-charcoal disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <FiChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>

      {/* Pages */}
      {pages.map((page, index) => {
        if (page === "...") {
          return (
            <span
              key={`ellipsis-${index}`}
              className="flex h-9 w-9 items-center justify-center text-sm text-editorial-stone/50"
              aria-hidden="true"
            >
              &hellip;
            </span>
          );
        }

        const pageNum = page as number;
        const isActive = pageNum === currentPage;

        return (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            aria-current={isActive ? "page" : undefined}
            aria-label={`Page ${pageNum}`}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors",
              isActive
                ? "bg-editorial-charcoal text-editorial-warm"
                : "text-editorial-stone hover:bg-editorial-ivory hover:text-editorial-charcoal"
            )}
          >
            {pageNum}
          </button>
        );
      })}

      {/* Next */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-sm text-editorial-stone transition-colors hover:bg-editorial-ivory hover:text-editorial-charcoal disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <FiChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}

/** Generate a compact page number array with ellipsis */
function generatePageNumbers(current: number, total: number): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "...")[] = [];

  pages.push(1);

  if (current > 3) pages.push("...");

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) pages.push("...");

  pages.push(total);

  return pages;
}
