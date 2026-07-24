"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { AvatarProps } from "@/types";

const sizeStyles = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
};

const sizeDimensions = {
  sm: 32,
  md: 40,
  lg: 56,
} as const;

/**
 * Avatar component that displays a user image or initials as fallback.
 *
 * @example
 * ```tsx
 * <Avatar initials="SC" src="/avatars/sarah.jpg" size="md" />
 * <Avatar initials="JD" size="sm" />
 * ```
 */
export default function Avatar({ src, initials, size = "md", className }: AvatarProps) {
  if (src) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-full bg-editorial-ivory",
          sizeStyles[size],
          className
        )}
      >
        <Image
          src={src}
          alt={`${initials} avatar`}
          width={sizeDimensions[size]}
          height={sizeDimensions[size]}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-editorial-charcoal font-medium text-editorial-warm",
        sizeStyles[size],
        className
      )}
      aria-label={`${initials} avatar`}
    >
      <span aria-hidden="true">{initials}</span>
    </div>
  );
}
