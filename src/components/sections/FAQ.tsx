"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ_ITEMS } from "@/constants";
import Section from "../layout/Section";
import SectionTitle from "../ui/SectionTitle";
import { FiPlus, FiMinus } from "react-icons/fi";

const easeOut = [0.25, 0.1, 0.25, 1] as const;

function FAQAccordion({
  item,
  isOpen,
  onToggle,
}: {
  item: { question: string; answer: string };
  isOpen: boolean;
  onToggle: () => void;
}) {
  const id = `faq-${item.question.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <div className="border-b border-editorial-clay/30 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        id={`${id}-trigger`}
        className="flex w-full items-center justify-between py-6 text-left transition-colors duration-200 hover:text-editorial-muted-blue"
      >
        <span className="pr-6 font-serif text-lg font-medium text-editorial-charcoal">
          {item.question}
        </span>
        <span className="flex-shrink-0 text-editorial-stone" aria-hidden="true">
          {isOpen ? (
            <FiMinus className="h-4 w-4 transition-transform duration-200" />
          ) : (
            <FiPlus className="h-4 w-4 transition-transform duration-200" />
          )}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-trigger`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-base/7 leading-relaxed text-editorial-stone">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section background="gray" id="faq">
      <SectionTitle
        badge="FAQ"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about Catalyst B2B."
      />

      <div className="mx-auto mt-16 max-w-3xl">
        {FAQ_ITEMS.map((item, index) => (
          <FAQAccordion
            key={item.question}
            item={item}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </Section>
  );
}
