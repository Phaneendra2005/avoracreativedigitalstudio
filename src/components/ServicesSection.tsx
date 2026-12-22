"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import {
  STUDIO_SERVICES,
  type ServiceOption,
  type StudioService,
} from "@/data/studioData";
import {
  PostersSocialMockup,
  VideoProductionMockup,
  WebsiteDevMockup,
  YouTubeThumbnailMockup,
} from "@/components/ServiceMockups";

interface ServicesSectionProps {
  onSelectService: (service: ServiceOption) => void;
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

function TiltServiceCard({ children, className = "" }: TiltCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined") {
      const canHover = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!canHover || reduced) return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 4.5).toFixed(2)),
      ry: Number((px * 4.5).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      data-cursor="card"
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          "background-color 380ms cubic-bezier(0.22, 1, 0.36, 1), border-color 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 380ms cubic-bezier(0.22, 1, 0.36, 1), transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

function renderServiceMockup(serviceId: string) {
  switch (serviceId) {
    case "website-development":
      return <WebsiteDevMockup />;
    case "promotional-ai-videos":
      return <VideoProductionMockup />;
    case "posters-banners-social":
      return <PostersSocialMockup />;
    case "youtube-thumbnail-design":
      return <YouTubeThumbnailMockup />;
    default:
      return null;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const featuredService = STUDIO_SERVICES[0];
  const secondaryServices = STUDIO_SERVICES.slice(1);

  const handleContactService = (service: StudioService) => {
    onSelectService(service.ctaServiceValue);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-[#F4F0E8] px-5 py-24 text-[#0B0B0D] sm:px-8 md:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-[#0B0B0D]/12 pb-10 md:mb-18 md:flex-row md:items-end"
        >
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9A7B40]">
              STUDIO CAPABILITIES
            </span>
            <h2
              id="services-heading"
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0B0B0D] sm:text-5xl lg:text-6xl"
            >
              WHAT WE CREATE
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#524F56] md:text-right md:text-lg">
            Creative solutions designed to make your business stand out.
          </p>
        </motion.div>

        {/* SERVICE 01 — Featured Flagship Website Development */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <TiltServiceCard className="avora-card-dark group relative overflow-hidden rounded-3xl border border-[#C8A96B]/40 bg-[#0B0B0D] p-6 text-[#F5F3EF] shadow-[0_32px_80px_-24px_rgba(11,11,13,0.4)] sm:p-10 lg:p-12">
            {/* Subtle top gold accent line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C8A96B] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(200,169,107,0.14)_0%,transparent_70%)]"
            />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-[#C8A96B]/45 bg-[#C8A96B]/12 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9BD86]">
                    SERVICE {featuredService.number} · PRIMARY DISCIPLINE
                  </span>
                </div>

                <h3 className="font-display text-3xl font-semibold leading-tight text-[#F5F3EF] sm:text-4xl">
                  {featuredService.title}
                </h3>

                <p className="max-w-xl text-base leading-relaxed text-[#929096] sm:text-lg">
                  {featuredService.description}
                </p>

                <ul className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                  {featuredService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs font-medium text-[#F5F3EF]/85 sm:text-sm"
                    >
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#C8A96B]/50 text-[#C8A96B]">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleContactService(featuredService)}
                    data-cursor="magnetic"
                    className="group/btn inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C8A96B] to-[#D9BD86] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] transition-all duration-300 hover:shadow-[0_10px_30px_rgba(200,169,107,0.35)]"
                  >
                    <span>CONTACT US</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                {renderServiceMockup(featuredService.id)}
              </div>
            </div>
          </TiltServiceCard>
        </motion.div>

        {/* SERVICES 02, 03, 04 — 3-Column Editorial Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {secondaryServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: 0.08 * index,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex"
            >
              <TiltServiceCard className="avora-card-light group flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-[#0B0B0D]/12 bg-white/75 p-6 shadow-[0_20px_50px_-24px_rgba(11,11,13,0.16)] backdrop-blur-sm sm:p-7">
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A7B40]">
                      SERVICE {service.number}
                    </span>
                    <span className="h-[1px] w-12 bg-[#C8A96B]/45 transition-all duration-300 group-hover:w-20" />
                  </div>

                  {/* Visual Composition */}
                  <div className="mb-6">{renderServiceMockup(service.id)}</div>

                  <h3 className="font-display text-2xl font-semibold leading-snug text-[#0B0B0D]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#524F56] sm:text-[15px]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#0B0B0D]/10 pt-4">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-[#2A282D]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C8A96B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => handleContactService(service)}
                    data-cursor="link"
                    className="group/btn inline-flex w-full items-center justify-between rounded-full border border-[#0B0B0D]/20 bg-[#0B0B0D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F3EF] transition-all duration-300 hover:border-[#C8A96B] hover:bg-[#111114] hover:text-[#D9BD86]"
                  >
                    <span>CONTACT US</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C8A96B] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                </div>
              </TiltServiceCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
