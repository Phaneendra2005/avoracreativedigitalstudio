"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/studioData";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-[#F4F0E8] px-5 py-24 text-[#0B0B0D] sm:px-8 md:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9A7B40]">
            CLARITY BEFORE WE BEGIN
          </span>
          <h2
            id="faq-heading"
            className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0B0B0D] sm:text-5xl"
          >
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </motion.div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.04 * idx }}
                className={`avora-card-light overflow-hidden rounded-2xl border ${
                  isOpen
                    ? "border-[#C8A96B] bg-white shadow-[0_14px_35px_-18px_rgba(11,11,13,0.16)]"
                    : "border-[#0B0B0D]/12 bg-white/60"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    data-cursor="link"
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#9A7B40]">
                        0{idx + 1}
                      </span>
                      <span className="text-base font-semibold text-[#0B0B0D] sm:text-lg">
                        {item.question}
                      </span>
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-[#C8A96B] bg-[#0B0B0D] text-[#D9BD86]"
                          : "border-[#0B0B0D]/15 text-[#0B0B0D]"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#0B0B0D]/8 px-6 pb-6 pt-4 pl-14 text-sm leading-relaxed text-[#524F56] sm:text-base">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
