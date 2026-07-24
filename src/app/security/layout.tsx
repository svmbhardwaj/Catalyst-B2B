import type { ReactNode } from "react";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Security & Compliance — Catalyst B2B",
  description: "Enterprise-grade security with SOC 2 Type II certification, end-to-end encryption, and comprehensive compliance coverage.",
  path: "/security",
});

export default function SecurityLayout({ children }: { children: ReactNode }) {
  return children;
}
