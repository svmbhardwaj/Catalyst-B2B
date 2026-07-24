import type { ReactNode } from "react";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Integrations — Catalyst B2B",
  description: "Connect Catalyst with your existing tech stack. Seamless integrations with HRIS, SSO, CRM, and productivity tools.",
  path: "/integrations",
});

export default function IntegrationsLayout({ children }: { children: ReactNode }) {
  return children;
}
