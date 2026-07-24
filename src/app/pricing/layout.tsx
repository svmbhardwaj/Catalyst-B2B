import type { ReactNode } from "react";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Pricing — Catalyst B2B",
  description: "Simple, transparent pricing for teams of all sizes. Start free and scale as you grow.",
  path: "/pricing",
});

export default function PricingLayout({ children }: { children: ReactNode }) {
  return children;
}
