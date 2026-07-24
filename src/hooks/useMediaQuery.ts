"use client";

import { useState, useEffect } from "react";

/**
 * Get the initial match state for a media query.
 * Falls back to `false` during SSR.
 */
function getInitialMatches(query: string): boolean {
  if (typeof window !== "undefined") {
    return window.matchMedia(query).matches;
  }
  return false;
}

/**
 * Tracks whether a CSS media query matches the current viewport.
 * Returns `true` once the query matches, `false` otherwise.
 *
 * Uses `matchMedia` under the hood and listens for changes.
 *
 * @example
 * ```tsx
 * const isMobile = useMediaQuery("(max-width: 768px)");
 * const isDesktop = useMediaQuery("(min-width: 1024px)");
 * ```
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => getInitialMatches(query));

  useEffect(() => {
    const mql = window.matchMedia(query);

    // Only subscribe to changes; initial value is set via lazy state
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);

  return matches;
}

/** Convenience breakpoint hooks */
export const useIsMobile = () => useMediaQuery("(max-width: 767px)");
export const useIsTablet = () => useMediaQuery("(min-width: 768px) and (max-width: 1023px)");
export const useIsDesktop = () => useMediaQuery("(min-width: 1024px)");
