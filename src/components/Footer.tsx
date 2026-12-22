"use client";

import { Instagram, MessageCircle } from "lucide-react";
import { NAV_LINKS, STUDIO_SERVICES, type ServiceOption } from "@/data/studioData";
import {
  STUDIO_CONFIG,
  buildWhatsAppUrl,
  isInstagramConfigured,
  isWhatsAppConfigured,
} from "@/config/studio";

interface FooterProps {
  onSelectService: (service: ServiceOption) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl();
  const hasWhatsApp = isWhatsAppConfigured();
  const hasInstagram = isInstagramConfigured();

  const scrollTo = (id: string) => {
    const cleanId = id.replace("#", "");
    if (cleanId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(cleanId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#C8A96B]/20 bg-[#111114] px-5 pb-10 pt-16 text-[#F5F3EF] sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3.5">
              <span className="h-11 w-11 overflow-hidden rounded-full border border-[#C8A96B]/45 bg-[#0B0B0D]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/avora-logo.webp"
                  alt="AVORA Creative Digital Studio logo"
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </span>
              <div>
                <p className="text-lg font-semibold tracking-[0.26em] text-[#F5F3EF]">
                  {STUDIO_CONFIG.name}
                </p>
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C8A96B]">
                  {STUDIO_CONFIG.subtitle}
                </p>
              </div>
            </div>

            <p className="mt-5 font-display text-xl italic text-[#D9BD86]">
              {STUDIO_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#929096]">
              Helping businesses strengthen their digital presence through
              websites, promotional &amp; AI videos, and impactful visual design.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8A96B]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    data-cursor="link"
                    className="text-sm text-[#929096] transition-colors hover:text-[#F5F3EF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8A96B]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {STUDIO_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectService(service.ctaServiceValue);
                      scrollTo("#services");
                    }}
                    data-cursor="link"
                    className="text-sm text-[#929096] transition-colors hover:text-[#F5F3EF]"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect — Official WhatsApp & Instagram Channels */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8A96B]">
              Connect
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                {hasWhatsApp && whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="inline-flex items-center gap-2.5 text-sm text-[#929096] transition-colors hover:text-[#D9BD86]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    <span>WhatsApp · {STUDIO_CONFIG.whatsappDisplay}</span>
                  </a>
                )}
              </li>

              <li>
                {hasInstagram && (
                  <a
                    href={STUDIO_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="inline-flex items-center gap-2.5 text-sm text-[#929096] transition-colors hover:text-[#D9BD86]"
                  >
                    <Instagram className="h-4 w-4 text-[#C8A96B]" />
                    <span>Instagram · {STUDIO_CONFIG.instagramUsername}</span>
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-hairline opacity-60" />

        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-xs text-[#929096] sm:flex-row">
          <p>
            © {STUDIO_CONFIG.copyrightYear} AVORA Creative Digital Studio. All
            Rights Reserved.
          </p>
          <p className="tracking-[0.2em] text-[#C8A96B]/80">
            {STUDIO_CONFIG.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
