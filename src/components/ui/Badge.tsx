import { cn } from "@/lib/utils";
import { BadgeVariant } from "@/types";

interface BadgeProps {
  children: string;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<string, string> = {
  default:
    "bg-editorial-charcoal text-editorial-warm",
  outline:
    "border border-editorial-clay text-editorial-stone",
  accent:
    "bg-editorial-ivory text-editorial-stone border border-editorial-clay/50",
};

export default function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-4 py-1.5 text-xs font-medium leading-none tracking-wider uppercase",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
