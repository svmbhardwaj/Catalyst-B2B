import { cn } from "@/lib/utils";

interface EnterpriseIllustrationProps {
  className?: string;
}

export default function EnterpriseIllustration({ className }: EnterpriseIllustrationProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl bg-gradient-to-br from-editorial-ivory via-editorial-cream to-editorial-beige p-1 shadow-[0_4px_24px_rgba(45,42,36,0.06)]",
        className
      )}
    >
      {/* Inner card */}
      <div className="flex h-full w-full flex-col rounded-2xl bg-white/90 p-6 backdrop-blur-sm md:p-8">
        {/* Decorative header */}
        <div className="mb-6 flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-editorial-dusty-orange/60" />
            <div className="h-2.5 w-2.5 rounded-full bg-editorial-sage/60" />
            <div className="h-2.5 w-2.5 rounded-full bg-editorial-muted-blue/60" />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="h-2 w-16 rounded-full bg-editorial-clay/40" />
            <div className="h-2 w-8 rounded-full bg-editorial-muted-blue/30" />
          </div>
        </div>

        {/* Dashboard illustration */}
        <svg
          viewBox="0 0 400 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Bar chart - muted palette */}
          <rect x="30" y="180" width="24" height="60" rx="3" fill="#D4C9B8" opacity="0.5" />
          <rect x="62" y="140" width="24" height="100" rx="3" fill="#C3B1E1" opacity="0.4" />
          <rect x="94" y="100" width="24" height="140" rx="3" fill="#9CAF88" opacity="0.4" />
          <rect x="126" y="120" width="24" height="120" rx="3" fill="#8B9DC3" opacity="0.5" />
          <rect x="158" y="70" width="24" height="170" rx="3" fill="#8B7355" opacity="0.6" />
          <rect x="190" y="90" width="24" height="150" rx="3" fill="#C88A6E" opacity="0.5" />

          {/* Line chart - muted blue */}
          <path
            d="M30 190L62 160L94 130L126 145L158 110L190 125"
            stroke="#8B9DC3"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.5"
          />

          {/* Data cards */}
          <rect x="240" y="30" width="140" height="55" rx="8" fill="#FAF7F2" stroke="#D4C9B8" strokeWidth="0.5" />
          <rect x="255" y="42" width="40" height="4" rx="2" fill="#C3B1E1" opacity="0.6" />
          <rect x="255" y="52" width="60" height="6" rx="3" fill="#8B7355" opacity="0.7" />
          <rect x="255" y="64" width="30" height="3" rx="1.5" fill="#D4C9B8" />

          <rect x="240" y="100" width="140" height="55" rx="8" fill="#FAF7F2" stroke="#D4C9B8" strokeWidth="0.5" />
          <rect x="255" y="112" width="40" height="4" rx="2" fill="#C3B1E1" opacity="0.6" />
          <rect x="255" y="122" width="50" height="6" rx="3" fill="#8B7355" opacity="0.7" />
          <rect x="255" y="134" width="25" height="3" rx="1.5" fill="#D4C9B8" />

          {/* Progress bars */}
          <rect x="240" y="175" width="140" height="3" rx="1.5" fill="#D4C9B8" opacity="0.5" />
          <rect x="240" y="175" width="90" height="3" rx="1.5" fill="#9CAF88" opacity="0.6" />
          <rect x="240" y="185" width="140" height="3" rx="1.5" fill="#D4C9B8" opacity="0.5" />
          <rect x="240" y="185" width="110" height="3" rx="1.5" fill="#8B9DC3" opacity="0.6" />
          <rect x="240" y="195" width="140" height="3" rx="1.5" fill="#D4C9B8" opacity="0.5" />
          <rect x="240" y="195" width="70" height="3" rx="1.5" fill="#C88A6E" opacity="0.6" />

          {/* Bottom stats */}
          <rect x="30" y="235" width="80" height="30" rx="6" fill="#FAF7F2" stroke="#D4C9B8" strokeWidth="0.5" />
          <rect x="40" y="243" width="30" height="3" rx="1.5" fill="#8B7355" opacity="0.7" />
          <rect x="40" y="250" width="50" height="2" rx="1" fill="#D4C9B8" />

          <rect x="120" y="235" width="80" height="30" rx="6" fill="#FAF7F2" stroke="#D4C9B8" strokeWidth="0.5" />
          <rect x="130" y="243" width="25" height="3" rx="1.5" fill="#8B7355" opacity="0.7" />
          <rect x="130" y="250" width="60" height="2" rx="1" fill="#D4C9B8" />

          <rect x="210" y="235" width="80" height="30" rx="6" fill="#FAF7F2" stroke="#D4C9B8" strokeWidth="0.5" />
          <rect x="220" y="243" width="35" height="3" rx="1.5" fill="#8B7355" opacity="0.7" />
          <rect x="220" y="250" width="45" height="2" rx="1" fill="#D4C9B8" />

          {/* Accent dot */}
          <circle cx="362" cy="65" r="4" fill="#C88A6E" opacity="0.15" />
          <circle cx="362" cy="65" r="2" fill="#C88A6E" />
        </svg>
      </div>
    </div>
  );
}
