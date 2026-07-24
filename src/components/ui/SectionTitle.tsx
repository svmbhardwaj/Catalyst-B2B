import { cn } from "@/lib/utils";
import type { SectionTitleProps } from "@/types";
import Badge from "./Badge";

/**
 * Section heading block with optional badge, title, and subtitle.
 *
 * @example
 * ```tsx
 * <SectionTitle
 *   badge="Features"
 *   title="Everything You Need"
 *   subtitle="A comprehensive suite of tools."
 *   align="center"
 * />
 * ```
 */
export default function SectionTitle({
  title,
  subtitle,
  className,
  align = "center",
  badge,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {badge && (
        <Badge variant="accent" className="mb-5">
          {badge}
        </Badge>
      )}

      <h2
        className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-editorial-charcoal sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>

      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-editorial-stone sm:text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
