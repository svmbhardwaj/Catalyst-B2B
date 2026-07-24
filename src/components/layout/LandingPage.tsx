"use client";

import { useState, useCallback } from "react";
import Hero from "@/components/sections/Hero";
import TrustedCompanies from "@/components/sections/TrustedCompanies";
import EnterpriseOverview from "@/components/sections/EnterpriseOverview";
import Features from "@/components/sections/Features";
import Benefits from "@/components/sections/Benefits";
import Statistics from "@/components/sections/Statistics";
import EnterpriseSolutions from "@/components/sections/EnterpriseSolutions";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import LeadCaptureModal from "@/components/sections/LeadCaptureModal";
import BackToTop from "@/components/ui/BackToTop";

export default function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  return (
    <>
      <Hero />
      <TrustedCompanies />
      <EnterpriseOverview />
      <Features />
      <Benefits />
      <Statistics />
      <EnterpriseSolutions />
      <Process />
      <Testimonials />
      <FAQ />
      <CTABanner onRequestDemo={openModal} />
      <LeadCaptureModal isOpen={isModalOpen} onClose={closeModal} />
      <BackToTop />
    </>
  );
}
