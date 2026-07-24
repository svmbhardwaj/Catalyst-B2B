import { cn } from "@/lib/utils";

const logos: Record<
  string,
  { primary: string; icon: React.ReactNode }
> = {
  TechCorp: {
    primary: "#8B9DC3",
    icon: (
      <rect x="1" y="4" width="6" height="16" rx="1" fill="#8B9DC3" />
    ),
  },
  InnovateLabs: {
    primary: "#C3B1E1",
    icon: (
      <>
        <circle cx="6" cy="8" r="3" fill="#C3B1E1" />
        <circle cx="14" cy="8" r="3" fill="#D4C9B8" />
        <circle cx="10" cy="16" r="3" fill="#8B9DC3" />
      </>
    ),
  },
  DataFlow: {
    primary: "#9CAF88",
    icon: (
      <path
        d="M2 16L6 8L10 14L14 4L18 12"
        stroke="#9CAF88"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  CloudPeak: {
    primary: "#8B9DC3",
    icon: (
      <path
        d="M12 6C12 6 8 6 7 9C5 9 3 11 3 14C3 17 5 18 8 18H16C19 18 21 16 21 14C21 12 20 10 18 10C18 7 15 6 12 6Z"
        fill="#D4C9B8"
      />
    ),
  },
  NexGen: {
    primary: "#C88A6E",
    icon: (
      <polygon points="10,4 18,18 2,18" fill="#C88A6E" />
    ),
  },
  StrataSys: {
    primary: "#8B7355",
    icon: (
      <>
        <rect x="3" y="6" width="14" height="12" rx="2" stroke="#8B7355" strokeWidth="1.5" fill="none" />
        <circle cx="10" cy="12" r="2" fill="#C3B1E1" />
      </>
    ),
  },
};

interface CompanyLogoProps {
  name: string;
  width?: number;
  className?: string;
}

export default function CompanyLogo({ name, width = 140, className }: CompanyLogoProps) {
  const logo = logos[name];

  if (!logo) {
    return (
      <div
        className={cn("flex h-10 items-center justify-center rounded-lg bg-editorial-ivory px-5", className)}
        style={{ width }}
      >
        <span className="text-sm font-medium text-editorial-stone">{name}</span>
      </div>
    );
  }

  return (
    <div
      className={cn("flex items-center gap-3", className)}
      style={{ width }}
      aria-label={`${name} logo`}
      role="img"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {logo.icon}
      </svg>

      <span className="text-sm font-medium tracking-tight" style={{ color: logo.primary }}>
        {name}
      </span>
    </div>
  );
}
