import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { icon: 8, text: "text-lg" },
  md: { icon: 10, text: "text-xl" },
  lg: { icon: 12, text: "text-2xl" },
};

export default function Logo({ className, showWordmark = true, size = "md" }: LogoProps) {
  const s = sizeMap[size];

  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5", className)}
      aria-label="Catalyst B2B"
    >
      {/* Logo Mark - refined SVG icon */}
      <div
        className="relative flex items-center justify-center rounded-xl bg-editorial-charcoal"
        style={{ width: s.icon * 4, height: s.icon * 4 }}
      >
        <svg
          width={s.icon * 2.5}
          height={s.icon * 2.5}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Stylized "C" with elegant accent */}
          <path
            d="M24 8C24 8 20 6 16 6C11 6 7 9 7 14C7 19 11 22 16 22C18 22 20 21 22 20"
            stroke="#FCFBF8"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M16 26L20 16"
            stroke="#C3B1E1"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Wordmark */}
      {showWordmark && (
        <div className={cn("font-serif font-medium tracking-tight", s.text)}>
          <span className="text-editorial-charcoal">Catalyst</span>
          <span className="ml-1.5 text-editorial-muted-blue">B2B</span>
        </div>
      )}
    </Link>
  );
}
