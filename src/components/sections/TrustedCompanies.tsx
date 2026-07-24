"use client";

import { motion } from "framer-motion";
import { TRUSTED_COMPANIES } from "@/constants";
import Container from "../ui/Container";
import CompanyLogo from "../ui/CompanyLogo";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

export default function TrustedCompanies() {
  return (
    <section className="border-y border-editorial-clay/30 bg-editorial-warm py-14">
      <Container>
        <p className="mb-10 text-center text-xs font-medium tracking-[0.15em] text-editorial-stone/60 uppercase">
          Trusted by leading enterprises worldwide
        </p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8"
        >
          {TRUSTED_COMPANIES.map((company) => (
            <motion.div
              key={company.name}
              variants={staggerItem}
              className="flex items-center justify-center"
            >
              <CompanyLogo name={company.name} width={company.width} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
