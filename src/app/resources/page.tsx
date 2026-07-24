"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { RESOURCE_ITEMS } from "@/constants/content";
import { FiArrowRight } from "react-icons/fi";
import { FaFilePdf, FaBookOpen, FaVideo, FaFileAlt, FaDownload } from "react-icons/fa";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { cn } from "@/lib/utils";

const typeIcons: Record<string, React.ComponentType> = {
  Whitepaper: FaFilePdf,
  "Case Study": FaBookOpen,
  Guide: FaFileAlt,
  Webinar: FaVideo,
  Template: FaDownload,
  Report: FaFilePdf,
};

const typeColors: Record<string, string> = {
  Whitepaper: "text-editorial-muted-blue bg-editorial-muted-blue/10",
  "Case Study": "text-editorial-sage bg-editorial-sage/10",
  Guide: "text-editorial-dusty-orange bg-editorial-dusty-orange/10",
  Webinar: "text-editorial-lavender bg-editorial-lavender/10",
  Template: "text-editorial-warm-brown bg-editorial-warm-brown/10",
  Report: "text-editorial-muted-blue bg-editorial-muted-blue/10",
};

export default function ResourcesPage() {
  return (
    <>
      <Container className="pt-24 md:pt-28">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resources" }]} />
      </Container>

      <section className="py-16 md:py-20">
        <Container>
          <SectionTitle
            badge="Resources"
            title="Knowledge Hub for Learning Leaders"
            subtitle="Access our library of whitepapers, case studies, guides, and templates to help you build a world-class learning organization."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {RESOURCE_ITEMS.map((item) => {
              const Icon = typeIcons[item.type] ?? FaFileAlt;
              return (
                <motion.div
                  key={item.title}
                  variants={staggerItem}
                  className="group rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-6 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(45,42,36,0.06)] hover:-translate-y-0.5"
                >
                  <div className={cn("mb-4 flex h-10 w-10 items-center justify-center rounded-xl", typeColors[item.type] ?? "bg-editorial-ivory text-editorial-stone")}>
                    <Icon aria-hidden="true" />
                  </div>
                  <Badge variant="outline" className="mb-3">{item.type}</Badge>
                  <h3 className="font-serif text-lg font-medium text-editorial-charcoal">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-editorial-stone">{item.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-editorial-stone/60">{item.duration}</span>
                    <Button variant="ghost" size="sm" className="gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      Access <FiArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </section>
    </>
  );
}
