"use client";

import { motion } from "framer-motion";
import { TEAM_MEMBERS, COMPANY_VALUES } from "@/constants/content";
import { STATISTICS } from "@/constants";
import Container from "@/components/ui/Container";
import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import Avatar from "@/components/ui/Avatar";
import StatCard from "@/components/ui/StatCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import { FiArrowRight } from "react-icons/fi";
import { staggerContainer, staggerItem } from "@/lib/animations";
export default function AboutPage() {
  return (
    <>
      <Container className="pt-24 md:pt-28">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      </Container>

      {/* Hero */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionTitle
              badge="About Us"
              title="Transforming Enterprise Learning Worldwide"
              subtitle="We're on a mission to make world-class learning accessible to every employee, everywhere."
              align="center"
            />
          </div>
        </Container>
      </section>

      {/* Story */}
      <Section background="gray">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-medium text-editorial-charcoal sm:text-4xl">Our Story</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-editorial-stone">
            <p>
              Catalyst B2B was founded in 2024 by a team of learning and technology veterans who recognized that traditional corporate training was failing to keep pace with the speed of modern business.
            </p>
            <p>
              We saw organizations spending millions on training that didn&apos;t translate to real skill development. Employees were going through the motions, and L&amp;D teams had no way to measure actual impact.
            </p>
            <p>
              So we built a different kind of learning platform — one that uses AI to create personalized learning experiences, provides real-time analytics on skill development, and seamlessly integrates with the tools organizations already use.
            </p>
            <p>
              Today, we serve over 500 enterprise clients worldwide and are trusted by Fortune 500 companies to power their workforce development.
            </p>
          </div>
        </div>
      </Section>

      {/* Stats */}
      <Section>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STATISTICS.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </motion.div>
      </Section>

      {/* Values */}
      <Section background="gray">
        <SectionTitle
          badge="Our Values"
          title="What We Believe In"
          subtitle="These principles guide every decision we make and every product we build."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-8 md:grid-cols-3"
        >
          {COMPANY_VALUES.map((value) => (
            <motion.div
              key={value.title}
              variants={staggerItem}
              className="rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-8"
            >
              <h3 className="font-serif text-xl font-medium text-editorial-charcoal">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-editorial-stone">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Team */}
      <Section>
        <SectionTitle
          badge="Our Team"
          title="Meet the Leadership Team"
          subtitle="Experienced leaders dedicated to transforming enterprise learning."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TEAM_MEMBERS.map((member) => (
            <motion.div
              key={member.name}
              variants={staggerItem}
              className="rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-8 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(45,42,36,0.06)]"
            >
              <Avatar initials={member.initials} size="lg" />
              <h3 className="mt-4 font-serif text-xl font-medium text-editorial-charcoal">{member.name}</h3>
              <p className="mt-1 text-sm font-medium text-editorial-muted-blue">{member.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-editorial-stone">{member.bio}</p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* CTA */}
      <section className="bg-editorial-charcoal py-20">
        <Container className="text-center">
          <h2 className="font-serif text-4xl font-medium text-editorial-warm sm:text-5xl">
            Want to Join Our Team?
          </h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">
            We&apos;re always looking for talented individuals who share our passion for transforming learning.
          </p>
          <div className="mt-8">
            <Button variant="secondary" className="bg-editorial-warm text-editorial-charcoal hover:bg-editorial-ivory gap-2">
              View Open Positions
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
