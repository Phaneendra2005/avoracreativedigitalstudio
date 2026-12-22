"use client";

import type { RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface HeroBrandIntroProps {
  scrollFadeRef: RefObject<HTMLDivElement | null>;
}

const CINEMATIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroBrandIntro({ scrollFadeRef }: HeroBrandIntroProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      ref={scrollFadeRef}
      className="pointer-events-none absolute inset-0 z-20 flex select-none items-center justify-center px-5 text-center"
    >
      <style>{`
        @keyframes avoraHeroFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -5px, 0);
          }
        }
        @keyframes avoraGoldSweep {
          0%, 66% {
            background-position: 180% 0;
          }
          100% {
            background-position: -80% 0;
          }
        }
        @keyframes avoraTaglineBreath {
          0%, 100% {
            opacity: 0.94;
          }
          50% {
            opacity: 0.82;
          }
        }
        .avora-hero-float {
          animation: avoraHeroFloat 6.4s ease-in-out 1.35s infinite;
        }
        .avora-hero-gold-sweep {
          position: relative;
        }
        .avora-hero-gold-sweep::after {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image: linear-gradient(
            110deg,
            transparent 34%,
            rgba(200, 169, 107, 0.65) 47%,
            rgba(217, 189, 134, 0.95) 50%,
            rgba(200, 169, 107, 0.65) 53%,
            transparent 66%
          );
          background-size: 260% 100%;
          background-position: 180% 0;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: avoraGoldSweep 7s ease-in-out 1.5s infinite;
        }
        .avora-hero-tagline-breath {
          animation: avoraTaglineBreath 6.4s ease-in-out 1.6s infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .avora-hero-float,
          .avora-hero-gold-sweep::after,
          .avora-hero-tagline-breath {
            animation: none !important;
          }
        }
      `}</style>

      <div className="-mt-6 flex flex-col items-center sm:-mt-8">
        <h1 className="flex flex-col items-center">
          {/* Main Brand Wordmark — Enters smoothly from translateY(-100px) with blur-to-sharp */}
          <motion.span
            initial={{ opacity: 0, y: -100, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.15, ease: CINEMATIC_EASE }}
            className="block"
          >
            <span className="avora-hero-float relative inline-block">
              <span
                data-text="AVORA"
                className="font-display avora-hero-gold-sweep block text-[3.1rem] font-semibold leading-none tracking-[0.22em] indent-[0.22em] text-[#F4F0E8] sm:text-7xl sm:tracking-[0.28em] sm:indent-[0.28em] md:text-8xl lg:text-[6.5rem]"
              >
                AVORA
              </span>
            </span>
          </motion.span>

          {/* Restrained champagne-gold architectural hairline */}
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scaleX: 0.25 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.22, ease: CINEMATIC_EASE }}
            className="my-4 block h-[1px] w-16 bg-gradient-to-r from-transparent via-[#C8A96B]/85 to-transparent sm:my-5 sm:w-24"
          />

          {/* Tagline — Staggered reveal after AVORA */}
          <motion.span
            initial={{ opacity: 0, y: -32, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.95, delay: 0.28, ease: CINEMATIC_EASE }}
            className="avora-hero-tagline-breath block text-xs font-medium uppercase tracking-[0.28em] indent-[0.28em] text-[#F4F0E8] sm:text-base sm:tracking-[0.36em] sm:indent-[0.36em] md:text-lg"
          >
            <span className="sr-only"> — </span>Ideas Into Impact.
          </motion.span>
        </h1>

        {/* Supporting Studio Label — Revealed last */}
        <motion.p
          initial={{ opacity: 0, y: -18, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, delay: 0.48, ease: CINEMATIC_EASE }}
          className="mt-3 text-[9px] font-semibold uppercase tracking-[0.34em] indent-[0.34em] text-[#C8A96B]/88 sm:mt-3.5 sm:text-[11px] sm:tracking-[0.42em] sm:indent-[0.42em]"
        >
          CREATIVE DIGITAL STUDIO
        </motion.p>
      </div>
    </div>
  );
}
