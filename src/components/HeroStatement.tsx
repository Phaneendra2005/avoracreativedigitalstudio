"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  PostersSplitVisual,
  ThumbnailsSplitVisual,
  VideoSplitVisual,
  WebsiteSplitVisual,
} from "@/components/CreativeUniverseVisuals";

interface ServiceCardSpec {
  id: string;
  label: string;
  title: string;
  renderVisual: () => ReactNode;
}

const SERVICE_CARDS: ServiceCardSpec[] = [
  {
    id: "websites",
    label: "01 — WEB DEVELOPMENT",
    title: "Premium Websites",
    renderVisual: () => <WebsiteSplitVisual />,
  },
  {
    id: "videos",
    label: "02 — VIDEO CREATION",
    title: "Promotional & AI Videos",
    renderVisual: () => <VideoSplitVisual />,
  },
  {
    id: "posters",
    label: "03 — CREATIVE DESIGN",
    title: "Posters & Social Media",
    renderVisual: () => <PostersSplitVisual />,
  },
  {
    id: "thumbnails",
    label: "04 — CONTENT DESIGN",
    title: "YouTube Thumbnails",
    renderVisual: () => <ThumbnailsSplitVisual />,
  },
];

export function HeroStatement() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="overview"
      aria-labelledby="hero-main-heading"
      className="relative overflow-hidden bg-[#0B0B0D] px-5 pb-14 pt-12 sm:px-8 lg:flex lg:min-h-[100dvh] lg:items-center lg:px-10 lg:pb-8 lg:pt-20"
    >
      {/* Subtle atmospheric champagne-gold lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-[540px] w-[620px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,169,107,0.11)_0%,rgba(11,11,13,0)_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[480px] w-[580px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,169,107,0.06)_0%,rgba(11,11,13,0)_70%)]"
      />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* 40% Left Brand Intro / 60% Right 2x2 Service Cards Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,40fr)_minmax(0,60fr)] lg:gap-8 xl:gap-12">
          {/* LEFT SIDE — AVORA INTRODUCTION (~40%) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C8A96B]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D9BD86] sm:text-[11px]">
                AVORA CREATIVE DIGITAL STUDIO
              </span>
            </div>

            <h2
              id="hero-main-heading"
              className="font-display text-[2.45rem] font-semibold leading-[0.98] tracking-[-0.015em] text-[#F5F3EF] sm:text-5xl xl:text-[3.75rem]"
            >
              IDEAS INTO{" "}
              <span className="bg-gradient-to-r from-[#C8A96B] via-[#D9BD86] to-[#C8A96B] bg-clip-text text-transparent">
                IMPACT.
              </span>
            </h2>

            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F3EF]/85 sm:text-sm">
              YOUR VISION.{" "}
              <span className="text-[#C8A96B]">OUR CREATIVE EXECUTION.</span>
            </p>

            <div className="my-5 h-[1px] w-20 bg-gradient-to-r from-[#C8A96B]/70 to-transparent" />

            <p className="max-w-md text-sm leading-relaxed text-[#929096] sm:text-base">
              We transform ideas into powerful digital experiences through
              premium websites, promotional videos, and creative visual designs.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-wrap xl:flex-nowrap">
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                data-cursor="magnetic"
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#C8A96B] to-[#D9BD86] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B0B0D] shadow-[0_12px_30px_rgba(200,169,107,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_38px_rgba(200,169,107,0.38)]"
              >
                <span>START YOUR PROJECT</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("about")}
                data-cursor="link"
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#C8A96B]/38 bg-[#111114]/80 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F3EF] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9BD86] hover:bg-[#111114] hover:text-[#D9BD86]"
              >
                <span>DISCOVER AVORA</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#C8A96B] transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>

          {/* RIGHT SIDE — FOUR CREATIVE SERVICE CARDS IN 2×2 GRID (~60%) */}
          <div className="grid grid-cols-1 gap-3.5 min-[388px]:grid-cols-2 sm:gap-4">
            {SERVICE_CARDS.map((card, idx) => (
              <motion.article
                key={card.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : 0.06 * idx,
                  ease: [0.22, 1, 0.36, 1],
                }}
                data-cursor="card"
                className="avora-card-dark avora-card-lift group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C8A96B]/22 bg-[#111114] p-3 sm:p-3.5 xl:p-4"
              >
                {card.renderVisual()}

                <div className="mt-3 flex items-end justify-between gap-2 px-0.5">
                  <div>
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B] sm:text-[10px] sm:tracking-[0.2em]">
                      {card.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToSection("services")}
                      className="mt-0.5 text-left font-display text-lg font-semibold leading-tight text-[#F5F3EF] transition-colors duration-300 group-hover:text-[#D9BD86] sm:text-xl xl:text-[1.35rem] after:absolute after:inset-0 after:content-['']"
                    >
                      {card.title}
                    </button>
                  </div>

                  <ArrowUpRight className="mb-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A96B]/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D9BD86]" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
