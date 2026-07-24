import type { ReactNode } from "react";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Contact Us — Catalyst B2B",
  description: "Get in touch with our team. We're here to help with any questions about our enterprise learning platform.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
