import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

const paddingStyles = {
  sm: "p-6",
  md: "p-8 md:p-10",
  lg: "p-10 md:p-12",
};

export default function Card({
  children,
  className,
  hover = false,
  padding = "md",
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-editorial-clay/60 bg-editorial-warm shadow-[0_2px_12px_rgba(45,42,36,0.04)]",
        paddingStyles[padding],
        hover &&
          "transition-all duration-400 hover:shadow-[0_8px_30px_rgba(45,42,36,0.06)] hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}
