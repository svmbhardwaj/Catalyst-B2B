import type { ReactNode } from "react";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Documentation — Catalyst B2B",
  description: "Comprehensive documentation for Catalyst B2B, including getting started guides, API references, and best practices.",
  path: "/docs",
});

export default function DocsLayout({ children }: { children: ReactNode }) {
  return children;
}
