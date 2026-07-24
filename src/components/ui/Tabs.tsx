"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { TabsProps } from "@/types";

/**
 * Accessible tabbed interface with animated active indicator.
 *
 * @example
 * ```tsx
 * <Tabs
 *   defaultTab="monthly"
 *   tabs={[
 *     { label: "Monthly", value: "monthly", content: <MonthlyPricing /> },
 *     { label: "Annual", value: "annual", content: <AnnualPricing /> },
 *   ]}
 * />
 * ```
 */
export default function Tabs({ tabs, defaultTab, className }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab ?? tabs[0]?.value ?? "");

  const activeContent = tabs.find((t) => t.value === activeTab)?.content;

  return (
    <div className={className}>
      {/* Tab List */}
      <div
        className="relative flex rounded-xl bg-editorial-ivory p-1"
        role="tablist"
        aria-label="Content tabs"
      >
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.value}
            aria-controls={`tabpanel-${tab.value}`}
            id={`tab-${tab.value}`}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              "relative z-10 flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-200",
              activeTab === tab.value
                ? "text-editorial-charcoal"
                : "text-editorial-stone hover:text-editorial-charcoal"
            )}
          >
            {tab.label}
          </button>
        ))}
        {/* Animated indicator */}
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="absolute inset-y-1 left-1 rounded-lg bg-editorial-warm shadow-sm"
          style={{
            width: `${100 / tabs.length}%`,
            left: `calc(${tabs.findIndex((t) => t.value === activeTab) * (100 / tabs.length)}% + 4px)`,
          }}
          aria-hidden="true"
        />
      </div>

      {/* Tab Panel */}
      <div
        id={`tabpanel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="mt-8"
      >
        {activeContent}
      </div>
    </div>
  );
}
