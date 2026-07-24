import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  /** Skeleton variant */
  variant?: "text" | "circular" | "rectangular";
}

/**
 * Skeleton loader for placeholder content during loading states.
 *
 * @example
 * ```tsx
 * <Skeleton className="h-4 w-48" /> // text line
 * <Skeleton variant="circular" className="h-10 w-10" /> // avatar
 * <Skeleton variant="rectangular" className="h-48 w-full" /> // image
 * ```
 */
export default function Skeleton({
  className,
  variant = "text",
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse bg-editorial-clay/40",
        variant === "circular" && "rounded-full",
        variant === "rectangular" && "rounded-xl",
        variant === "text" && "h-4 w-full rounded",
        className
      )}
    />
  );
}

/** Blog post card skeleton */
export function BlogCardSkeleton() {
  return (
    <div className="rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-6">
      <Skeleton variant="rectangular" className="mb-4 h-48 w-full" />
      <Skeleton className="mb-2 h-4 w-24" />
      <Skeleton className="mb-3 h-6 w-3/4" />
      <Skeleton className="mb-2 h-4 w-full" />
      <Skeleton className="mb-2 h-4 w-5/6" />
      <div className="mt-4 flex items-center gap-3">
        <Skeleton variant="circular" className="h-8 w-8" />
        <div className="flex-1">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="mt-1 h-3 w-16" />
        </div>
      </div>
    </div>
  );
}

/** Page hero skeleton */
export function PageHeroSkeleton() {
  return (
    <div className="py-20 md:py-28">
      <Skeleton className="mx-auto mb-4 h-4 w-32" />
      <Skeleton className="mx-auto mb-4 h-10 w-3/4 max-w-2xl" />
      <Skeleton className="mx-auto h-5 w-2/3 max-w-xl" />
    </div>
  );
}
