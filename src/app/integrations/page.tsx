"use client";

import { useState, useMemo } from "react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Badge from "@/components/ui/Badge";
import { INTEGRATIONS } from "@/constants/content";
import { FiExternalLink } from "react-icons/fi";
import { cn } from "@/lib/utils";

const categories = ["All", ...new Set(INTEGRATIONS.map((i) => i.category))];

export default function IntegrationsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(
    () => activeCategory === "All" ? INTEGRATIONS : INTEGRATIONS.filter((i) => i.category === activeCategory),
    [activeCategory]
  );

  const featured = useMemo(() => filtered.filter((i) => i.featured), [filtered]);

  return (
    <>
      <Container className="pt-24 md:pt-28">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Integrations" }]} />
      </Container>

      <section className="py-16 md:py-20">
        <Container>
          <SectionTitle
            badge="Integrations"
            title="Seamless Connections with Your Tech Stack"
            subtitle="Catalyst integrates with the tools you already use, making adoption seamless and data flow effortless."
          />

          {/* Category Tabs */}
          <div className="mt-12 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors",
                  activeCategory === cat
                    ? "bg-editorial-charcoal text-editorial-warm"
                    : "bg-editorial-ivory text-editorial-stone hover:text-editorial-charcoal"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured */}
          {featured.length > 0 && (
            <div className="mt-10">
              <h3 className="text-sm font-medium tracking-wider text-editorial-stone/60 uppercase mb-4">Featured Integrations</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {featured.map((integration) => (
                  <a
                    key={integration.name}
                    href={integration.docsUrl}
                    className="group rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-6 transition-all hover:shadow-[0_8px_24px_rgba(45,42,36,0.06)] hover:-translate-y-0.5"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-editorial-ivory text-lg font-serif text-editorial-charcoal">
                        {integration.logo}
                      </div>
                      <FiExternalLink className="h-4 w-4 text-editorial-stone/40 group-hover:text-editorial-charcoal transition-colors" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-medium text-editorial-charcoal">{integration.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-editorial-stone">{integration.description}</p>
                    <Badge variant="outline" className="mt-4">{integration.category}</Badge>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* All Integrations */}
          <div className="mt-12">
            <h3 className="text-sm font-medium tracking-wider text-editorial-stone/60 uppercase mb-4">All Integrations</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((integration) => (
                <a
                  key={integration.name}
                  href={integration.docsUrl}
                  className="group flex items-center gap-4 rounded-xl border border-editorial-clay/40 bg-editorial-warm p-5 transition-all hover:shadow-[0_4px_16px_rgba(45,42,36,0.05)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-editorial-ivory text-sm font-serif text-editorial-charcoal">
                    {integration.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-editorial-charcoal">{integration.name}</p>
                    <p className="text-xs text-editorial-stone/60">{integration.category}</p>
                  </div>
                  <FiExternalLink className="h-3.5 w-3.5 text-editorial-stone/30 group-hover:text-editorial-charcoal transition-colors flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
