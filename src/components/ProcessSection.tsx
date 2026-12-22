"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/data/studioData";

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const desktopCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const desktopCards = desktopCardRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    const mobileCards = mobileCardRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );

    const mm = gsap.matchMedia();

    // Desktop (>= 1024px): Pin section and scrub through 5 sequential stages
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        if (desktopCards.length === 0) return;

        gsap.set(desktopCards, { opacity: 0, y: 36, scale: 0.97 });
        if (lineRef.current) {
          gsap.set(lineRef.current, { scaleX: 0.06 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=2000",
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.5,
            invalidateOnRefresh: true,
            refreshPriority: -1,
          },
        });

        desktopCards.forEach((card, index) => {
          tl.to(
            card,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1,
              ease: "power3.out",
            },
            index
          );
        });

        if (lineRef.current) {
          tl.to(
            lineRef.current,
            {
              scaleX: 1,
              duration: desktopCards.length,
              ease: "none",
            },
            0
          );
        }

        // Brief hold after STEP 05 reveals before releasing the pin
        tl.to({}, { duration: 0.35 });
      }
    );

    // Mobile (< 1024px): Shorter touch-friendly pin across the same 5 sequential stages
    mm.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        if (mobileCards.length === 0) return;

        gsap.set(mobileCards, { opacity: 0, y: 35, scale: 0.97 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: () =>
              section.offsetHeight > window.innerHeight
                ? "bottom-=64 bottom"
                : "top top",
            end: "+=1150",
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.45,
            invalidateOnRefresh: true,
            refreshPriority: -1,
          },
        });

        mobileCards.forEach((card, index) => {
          tl.to(
            card,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1,
              ease: "power3.out",
            },
            index
          );
        });

        tl.to({}, { duration: 0.25 });
      }
    );

    // Reduced motion: display all cards immediately without pinning or movement
    mm.add("(prefers-reduced-motion: reduce)", () => {
      if (desktopCards.length > 0) {
        gsap.set(desktopCards, { opacity: 1, y: 0, scale: 1 });
      }
      if (mobileCards.length > 0) {
        gsap.set(mobileCards, { opacity: 1, y: 0, scale: 1 });
      }
      if (lineRef.current) {
        gsap.set(lineRef.current, { scaleX: 1 });
      }
    });

    // Recalculate after HeroSequence creates/resizes its upstream pin-spacer and after fonts load
    let refreshRaf = 0;
    const scheduleRefresh = () => {
      cancelAnimationFrame(refreshRaf);
      refreshRaf = requestAnimationFrame(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    };

    const initTimer = window.setTimeout(scheduleRefresh, 80);
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(scheduleRefresh);
    }

    const overviewEl = document.getElementById("overview");
    let lastOverviewTop = overviewEl?.offsetTop ?? 0;

    const mainEl = section.parentElement;
    const upstreamObserver =
      mainEl && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            const currentTop = overviewEl?.offsetTop ?? 0;
            if (Math.abs(currentTop - lastOverviewTop) > 2) {
              lastOverviewTop = currentTop;
              scheduleRefresh();
            }
          })
        : null;
    if (upstreamObserver && mainEl) {
      upstreamObserver.observe(mainEl);
    }

    return () => {
      window.clearTimeout(initTimer);
      cancelAnimationFrame(refreshRaf);
      upstreamObserver?.disconnect();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-[#F4F0E8] px-5 py-24 text-[#0B0B0D] sm:px-8 md:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16 max-w-2xl md:mb-20">
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9A7B40]">
            HOW WE WORK
          </span>
          <h2
            id="process-heading"
            className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0B0B0D] sm:text-5xl lg:text-6xl"
          >
            FROM IDEA TO IMPACT
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#524F56]">
            A structured, transparent workflow engineered to move your project
            smoothly from initial brief to launch.
          </p>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="relative hidden lg:block">
          {/* Track & Scroll-Progress Animated Gold Connector */}
          <div className="relative mb-10 h-[2px] w-full bg-[#0B0B0D]/12">
            <div
              ref={lineRef}
              className="h-full w-full origin-left scale-x-[0.06] bg-gradient-to-r from-[#C8A96B] via-[#9A7B40] to-[#C8A96B]"
            />
          </div>

          <div className="grid grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <div key={step.number} className="group relative h-full pt-6">
                {/* Node dot positioned on timeline */}
                <span className="absolute -top-[47px] left-0 flex h-4 w-4 items-center justify-center rounded-full border border-[#9A7B40] bg-[#F4F0E8] transition-transform duration-300 group-hover:scale-125">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9A7B40]" />
                </span>

                {/* Dedicated GSAP animation wrapper */}
                <div
                  ref={(el) => {
                    desktopCardRefs.current[index] = el;
                  }}
                  className="h-full"
                >
                  <div className="avora-card-light avora-card-lift h-full overflow-hidden rounded-2xl border border-[#0B0B0D]/10 bg-white/60 p-5 shadow-sm">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A7B40]">
                      {step.number}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#0B0B0D]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#524F56]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="relative space-y-6 border-l border-[#C8A96B]/45 pl-6 lg:hidden">
          {PROCESS_STEPS.map((step, index) => (
            <div key={step.number} className="relative">
              <span className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#9A7B40] bg-[#F4F0E8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9A7B40]" />
              </span>

              {/* Dedicated GSAP animation wrapper */}
              <div
                ref={(el) => {
                  mobileCardRefs.current[index] = el;
                }}
              >
                <div className="avora-card-light overflow-hidden rounded-2xl border border-[#0B0B0D]/10 bg-white/65 p-5 shadow-sm">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9A7B40]">
                    {step.number}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#0B0B0D]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#524F56]">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
