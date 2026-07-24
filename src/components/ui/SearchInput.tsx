"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import type { SearchInputProps } from "@/types";
import { FiSearch, FiX } from "react-icons/fi";

/**
 * Search input with icon and clear button.
 *
 * @example
 * ```tsx
 * <SearchInput
 *   value={search}
 *   onChange={setSearch}
 *   placeholder="Search articles..."
 * />
 * ```
 */
export default function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  className,
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={cn("relative", className)}>
      <FiSearch
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-editorial-stone/50"
        aria-hidden="true"
      />

      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-xl border border-editorial-clay/60 bg-editorial-warm py-2.5 pl-10 pr-10 text-sm text-editorial-charcoal placeholder:text-editorial-stone/50 transition-all focus:border-editorial-muted-blue focus:outline-none focus:ring-1 focus:ring-editorial-muted-blue"
      />

      {value && (
        <button
          type="button"
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full text-editorial-stone/50 hover:text-editorial-charcoal transition-colors"
          aria-label="Clear search"
        >
          <FiX className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
