"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Menu, MessageCircle, X } from "lucide-react";
import { NAV_LINKS } from "@/data/studioData";
import {
  STUDIO_CONFIG,
  buildWhatsAppUrl,
  isInstagramConfigured,
  isWhatsAppConfigured,
} from "@/config/studio";

interface NavbarProps {
  showBackground: boolean;
}

export function Navbar({ showBackground }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#home");

  const whatsappUrl = buildWhatsAppUrl();
  const hasInstagram = isInstagramConfigured();
  const hasWhatsApp = isWhatsAppConfigured();

  useEffect(() => {
    const onScroll = () => {
      const ids = ["contact", "faq", "about", "services", "home"];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.42) {
          setActiveSection(`#${id}`);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    document.body.style.overflow = "";
    setMobileOpen(false);
    const id = href.replace("#", "");
    requestAnimationFrame(() => {
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          showBackground
            ? "bg-[#0B0B0D]/88 backdrop-blur-md border-b border-[#C8A96B]/20 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
            : "bg-transparent border-b border-transparent py-4 md:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Exact Uploaded AVORA Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            data-cursor="link"
            aria-label="AVORA Creative Digital Studio Home"
            className="group flex items-center gap-3 focus-visible:outline-none"
          >
            <span className="relative h-9 w-9 overflow-hidden rounded-full border border-[#C8A96B]/45 bg-[#0B0B0D] shadow-[0_0_18px_rgba(200,169,107,0.18)] transition-transform duration-300 group-hover:scale-105 md:h-10 md:w-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/avora-logo.webp"
                alt="AVORA Creative Digital Studio logo"
                width={40}
                height={40}
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-sans-body text-sm font-semibold tracking-[0.26em] text-[#F5F3EF] md:text-base">
                AVORA
              </span>
              <span className="hidden text-[9px] font-medium tracking-[0.24em] text-[#C8A96B] sm:block">
                CREATIVE DIGITAL STUDIO
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  data-cursor="link"
                  className={`group relative py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isActive
                      ? "text-[#D9BD86]"
                      : "text-[#F5F3EF]/82 hover:text-[#F5F3EF]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-[#C8A96B] to-[#D9BD86] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-4 md:flex">
            {hasInstagram && (
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow AVORA on Instagram"
                data-cursor="link"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A96B]/25 text-[#F5F3EF]/80 transition-all duration-300 hover:border-[#C8A96B] hover:text-[#D9BD86]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            )}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact");
              }}
              data-cursor="magnetic"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#C8A96B]/60 bg-[#C8A96B]/12 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5F3EF] transition-all duration-300 hover:border-[#D9BD86] hover:bg-[#C8A96B] hover:text-[#0B0B0D]"
            >
              <span>LET&apos;S TALK</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 md:hidden">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact");
              }}
              className="rounded-full border border-[#C8A96B]/55 bg-[#C8A96B]/15 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5F3EF]"
            >
              LET&apos;S TALK
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A96B]/30 bg-[#111114]/90 text-[#F5F3EF] transition-colors hover:border-[#C8A96B]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0B0D]/98 px-6 pb-10 pt-24 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="font-display flex items-baseline justify-between border-b border-[#C8A96B]/15 pb-3 text-3xl font-medium tracking-wide text-[#F5F3EF] transition-colors hover:text-[#D9BD86]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans-body text-xs tracking-[0.2em] text-[#C8A96B]/75">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[#929096]">
                {STUDIO_CONFIG.tagline}
              </p>
              <div className="flex flex-col gap-3">
                {hasWhatsApp && whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 rounded-full bg-[#C8A96B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleNavClick("#contact")}
                    className="flex items-center justify-center gap-2.5 rounded-full bg-[#C8A96B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Start Your Project</span>
                  </button>
                )}

                {hasInstagram && (
                  <a
                    href={STUDIO_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 rounded-full border border-[#C8A96B]/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F3EF]"
                  >
                    <Instagram className="h-4 w-4 text-[#C8A96B]" />
                    <span>Follow AVORA on Instagram</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
