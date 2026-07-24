import type { ReactNode } from "react";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Resources — Catalyst B2B",
  description: "Access whitepapers, case studies, guides, webinars, and templates on enterprise learning and development.",
  path: "/resources",
});

export default function ResourcesLayout({ children }: { children: ReactNode }) {
  return children;
}
