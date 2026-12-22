"use client";

import { motion } from "framer-motion";
import { WHY_CHOOSE_AVORA } from "@/data/studioData";

export function WhyAvoraSection() {
  return (
    <section
      id="why-avora"
      aria-labelledby="why-avora-heading"
      className="relative overflow-hidden bg-[#111114] px-5 py-24 text-[#F5F3EF] sm:px-8 md:py-32 lg:px-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,169,107,0.08)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Sticky Left Heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-28">
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C8A96B]">
                THE STUDIO STANDARD
              </span>
              <h2
                id="why-avora-heading"
                className="mt-3 font-display text-4xl font-semibold leading-[1.06] text-[#F5F3EF] sm:text-5xl"
              >
                WHY BUSINESSES CHOOSE AVORA
              </h2>
              <div className="mt-6 h-[1px] w-20 bg-gradient-to-r from-[#C8A96B] to-transparent" />
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#929096]">
                Every engagement pairs thoughtful aesthetics with business
                clarity—giving your customers an immediate reason to trust what
                you offer.
              </p>
            </div>
          </motion.div>

          {/* 6 Editorial Strength Rows */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_AVORA.map((strength, idx) => (
                <motion.div
                  key={strength.index}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.06 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="avora-card-dark avora-card-lift group relative overflow-hidden rounded-2xl border border-[#C8A96B]/20 bg-[#0B0B0D]/80 p-6"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-display text-2xl font-medium italic text-[#C8A96B]">
                      {strength.index}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C8A96B]/50 transition-colors duration-300 group-hover:bg-[#D9BD86]" />
                  </div>
                  <h3 className="text-base font-semibold leading-snug text-[#F5F3EF]">
                    {strength.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#929096]">
                    {strength.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
