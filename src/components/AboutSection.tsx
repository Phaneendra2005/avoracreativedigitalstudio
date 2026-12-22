"use client";

import { motion } from "framer-motion";
import { STUDIO_CONFIG } from "@/config/studio";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#0B0B0D] px-5 py-24 text-[#F5F3EF] sm:px-8 md:py-32 lg:px-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,169,107,0.1)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Identity Plaque using Exact Uploaded Brand Logo */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-5"
          >
            <div className="avora-card-dark avora-card-lift relative mx-auto max-w-md overflow-hidden rounded-3xl border border-[#C8A96B]/30 bg-[#111114] p-7 shadow-[0_28px_70px_rgba(0,0,0,0.65)] sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(200,169,107,0.14)_0%,transparent_65%)]"
              />
              <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-full border border-[#C8A96B]/45 bg-[#0B0B0D] shadow-[0_0_50px_rgba(200,169,107,0.16)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/avora-logo.webp"
                  alt="AVORA Creative Digital Studio official brand emblem"
                  width={1254}
                  height={1254}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="relative mt-7 border-t border-[#C8A96B]/20 pt-5 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C8A96B]">
                  {STUDIO_CONFIG.subtitle}
                </p>
                <p className="mt-2 font-display text-2xl italic text-[#F5F3EF]">
                  {STUDIO_CONFIG.tagline}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Brand Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 space-y-6 lg:order-2 lg:col-span-7"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C8A96B]">
              ABOUT AVORA
            </span>

            <h2
              id="about-heading"
              className="font-display text-4xl font-semibold leading-[1.06] text-[#F5F3EF] sm:text-5xl lg:text-6xl"
            >
              CREATIVITY WITH PURPOSE.
            </h2>

            <div className="h-[1px] w-24 bg-gradient-to-r from-[#C8A96B] to-transparent" />

            <p className="text-lg leading-relaxed text-[#F5F3EF]/90 sm:text-xl">
              AVORA Creative Digital Studio is focused on helping businesses
              strengthen their digital presence through thoughtful design,
              modern websites, and creative digital content.
            </p>

            <p className="text-base leading-relaxed text-[#929096] sm:text-lg">
              We believe that every business deserves a digital identity that
              communicates its value and makes a lasting impression.
            </p>

            <div className="pt-4">
              <div className="avora-card-dark avora-card-lift inline-flex flex-col overflow-hidden rounded-2xl border border-[#C8A96B]/25 bg-[#111114] px-6 py-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#929096]">
                  OUR TAGLINE
                </span>
                <span className="mt-1 font-display text-2xl font-semibold tracking-wide text-[#D9BD86] sm:text-3xl">
                  IDEAS INTO IMPACT.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
