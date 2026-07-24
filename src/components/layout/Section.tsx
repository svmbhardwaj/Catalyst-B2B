import { cn } from "@/lib/utils";
import type { SectionProps, SectionBackground } from "@/types";
import Container from "../ui/Container";

/**
 * Named background styles for common section variants.
 * Use the `background` prop for predefined options,
 * or pass custom Tailwind classes via `className` for one-off sections.
 */
const backgroundStyles: Record<SectionBackground, string> = {
  white: "bg-editorial-warm",
  gray: "bg-editorial-ivory",
  blue: "bg-editorial-cream",
};

/**
 * Reusable section wrapper with consistent vertical padding,
 * a centered container, and optional background variants.
 *
 * The `background` prop maps to predefined color palettes;
 * for custom backgrounds, pass Tailwind classes via `className`.
 *
 * @example
 * ```tsx
 * <Section id="features" background="gray">
 *   <h2>Features</h2>
 * </Section>
 * ```
 *
 * @example
 * ```tsx
 * <Section className="bg-gradient-to-b from-editorial-warm to-editorial-ivory">
 *   <h2>Custom Background</h2>
 * </Section>
 * ```
 */
export default function Section({
  children,
  className,
  id,
  background = "white",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-28 lg:py-32",
        backgroundStyles[background],
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
