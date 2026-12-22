"use client";

import { Film, Globe, Layers, Play, Sparkles, TrendingUp } from "lucide-react";

export function WebsiteDevMockup() {
  return (
    <div className="relative flex w-full items-center justify-center py-4 md:py-6">
      {/* Subtle studio ambient highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(200,169,107,0.22)_0%,transparent_65%)]"
      />

      {/* Desktop Browser Frame */}
      <div className="relative w-full max-w-[540px] rounded-2xl border border-[#C8A96B]/30 bg-[#111114] p-2.5 shadow-[0_30px_70px_-15px_rgba(11,11,13,0.45)] transition-transform duration-500 group-hover:-translate-y-1">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between border-b border-[#C8A96B]/15 px-3 pb-2.5 pt-1">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#C8A96B]/70" />
            <span className="h-2 w-2 rounded-full bg-[#F5F3EF]/25" />
            <span className="h-2 w-2 rounded-full bg-[#F5F3EF]/25" />
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-[#0B0B0D] px-3 py-1 text-[9px] tracking-[0.16em] text-[#929096]">
            <Globe className="h-2.5 w-2.5 text-[#C8A96B]" />
            <span>BESPOKE BUSINESS PLATFORM</span>
          </div>
          <span className="text-[9px] tracking-widest text-[#C8A96B]">LIVE</span>
        </div>

        {/* Simulated Luxury Website Canvas */}
        <div className="relative mt-2 overflow-hidden rounded-xl bg-[#0B0B0D]">
          <div className="grid grid-cols-12 gap-3 p-4 sm:p-5">
            <div className="col-span-7 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[8px] font-semibold uppercase tracking-[0.26em] text-[#C8A96B]">
                  ATELIER ARCHITECTURE
                </span>
                <div className="mt-1.5 font-display text-lg font-semibold leading-tight text-[#F5F3EF] sm:text-xl">
                  Elevated Brand Presence Online
                </div>
                <p className="mt-1.5 text-[10px] leading-relaxed text-[#929096]">
                  Responsive layouts built to earn trust and convert visitors into enquiries.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#C8A96B] px-3 py-1 text-[8px] font-semibold uppercase tracking-[0.18em] text-[#0B0B0D]">
                  Start Enquiry
                </span>
                <span className="rounded-full border border-[#C8A96B]/30 px-3 py-1 text-[8px] uppercase tracking-[0.15em] text-[#F5F3EF]/75">
                  Explore
                </span>
              </div>
            </div>

            <div className="col-span-5 relative overflow-hidden rounded-lg border border-[#C8A96B]/20 bg-[#151519]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/frames/ezgif-frame-060.webp"
                alt="Desktop and mobile responsive showcase"
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="h-32 w-full object-cover opacity-90 sm:h-36"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
            </div>
          </div>

          {/* Warm Ivory Section Preview Strip inside desktop frame */}
          <div className="grid grid-cols-3 gap-2 bg-[#F4F0E8] px-4 py-3 text-[#0B0B0D]">
            {["Responsive UX", "Clear Hierarchy", "Lead Capture"].map((pill) => (
              <div
                key={pill}
                className="rounded-md border border-[#0B0B0D]/10 bg-white/70 px-2 py-1.5 text-center text-[8px] font-semibold uppercase tracking-[0.12em] text-[#0B0B0D]"
              >
                {pill}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlapping Mobile Device Mockup */}
      <div className="absolute -bottom-2 right-1 w-[112px] rounded-[20px] border border-[#C8A96B]/45 bg-[#0B0B0D] p-1.5 shadow-[0_24px_50px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:translate-y-[-6px] sm:right-3 sm:w-[132px]">
        <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-[#F5F3EF]/20" />
        <div className="overflow-hidden rounded-[14px] border border-[#C8A96B]/20 bg-[#111114] p-2.5">
          <div className="text-[7px] font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
            MOBILE READY
          </div>
          <div className="mt-1 font-display text-xs font-semibold leading-snug text-[#F5F3EF]">
            Seamless Touch Flow
          </div>
          <div className="mt-2 h-12 overflow-hidden rounded-md border border-[#C8A96B]/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/frames/ezgif-frame-240.webp"
              alt="Mobile responsive brand preview"
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-2 rounded-full bg-[#C8A96B] py-1 text-center text-[7px] font-bold uppercase tracking-[0.14em] text-[#0B0B0D]">
            Book Call
          </div>
        </div>
      </div>
    </div>
  );
}

export function VideoProductionMockup() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#C8A96B]/25 bg-[#0B0B0D] p-3 shadow-[0_20px_45px_rgba(11,11,13,0.3)]">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-[#111114]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/frames/ezgif-frame-215.webp"
          alt="Promotional and AI video visual composition"
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/85 via-[#0B0B0D]/20 to-transparent" />

        {/* Top Studio HUD */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A96B]/35 bg-[#0B0B0D]/80 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-[#D9BD86] backdrop-blur-sm">
            <Film className="h-2.5 w-2.5" />
            <span>AI MOTION &amp; PROMO</span>
          </span>
          <span className="rounded bg-[#0B0B0D]/80 px-2 py-0.5 text-[9px] tracking-[0.15em] text-[#F5F3EF]/85">
            4K CINEMA
          </span>
        </div>

        {/* Center Play Focal */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9BD86]/65 bg-[#0B0B0D]/70 text-[#D9BD86] shadow-[0_0_30px_rgba(200,169,107,0.35)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </div>
        </div>

        {/* Timeline Scrubber Track */}
        <div className="absolute bottom-2.5 left-3 right-3 space-y-1.5">
          <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.18em] text-[#F5F3EF]/75">
            <span>Brand Commercial Sequence</span>
            <span className="text-[#D9BD86]">00:24</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-[#F5F3EF]/20">
            <div className="h-full w-[64%] rounded-full bg-gradient-to-r from-[#C8A96B] to-[#D9BD86]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PostersSocialMockup() {
  return (
    <div className="relative flex h-[220px] items-center justify-center overflow-hidden rounded-xl border border-[#C8A96B]/25 bg-[#0B0B0D] p-4 shadow-[0_20px_45px_rgba(11,11,13,0.3)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(200,169,107,0.16)_0%,transparent_70%)]"
      />

      {/* Left Tilted Ad Banner Card */}
      <div className="relative -mr-5 mt-3 h-[148px] w-[112px] -rotate-6 overflow-hidden rounded-lg border border-[#C8A96B]/30 bg-[#151519] p-2.5 shadow-xl transition-transform duration-500 group-hover:-rotate-8 group-hover:-translate-x-1">
        <span className="text-[7px] font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
          BANNER
        </span>
        <div className="mt-1.5 font-display text-xs font-semibold leading-tight text-[#F5F3EF]">
          Seasonal Launch
        </div>
        <div className="mt-2 h-16 overflow-hidden rounded border border-[#C8A96B]/20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/frames/ezgif-frame-120.webp"
            alt="Campaign banner design"
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Center Featured Editorial Poster */}
      <div className="relative z-10 flex h-[174px] w-[132px] flex-col justify-between overflow-hidden rounded-lg border border-[#D9BD86]/50 bg-[#F4F0E8] p-3 text-[#0B0B0D] shadow-[0_20px_40px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:-translate-y-1.5">
        <div className="flex items-center justify-between border-b border-[#0B0B0D]/15 pb-1.5">
          <span className="text-[7px] font-bold uppercase tracking-[0.2em] text-[#9A7B40]">
            POSTER
          </span>
          <Layers className="h-2.5 w-2.5 text-[#9A7B40]" />
        </div>
        <div className="my-auto">
          <div className="font-display text-base font-semibold leading-[1.05]">
            Signature Visual Identity
          </div>
          <p className="mt-1 text-[8px] leading-snug text-[#5B585F]">
            Print &amp; social layouts engineered to stand out.
          </p>
        </div>
        <div className="flex items-center justify-between bg-[#0B0B0D] px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.18em] text-[#D9BD86]">
          <span>CAMPAIGN</span>
          <span>2026</span>
        </div>
      </div>

      {/* Right Social Carousel Card */}
      <div className="relative -ml-5 mt-3 flex h-[148px] w-[112px] rotate-6 flex-col justify-between overflow-hidden rounded-lg border border-[#C8A96B]/30 bg-[#111114] p-2.5 shadow-xl transition-transform duration-500 group-hover:rotate-8 group-hover:translate-x-1">
        <div className="flex items-center justify-between">
          <span className="text-[7px] font-semibold uppercase tracking-[0.2em] text-[#D9BD86]">
            SOCIAL KIT
          </span>
          <Sparkles className="h-2.5 w-2.5 text-[#C8A96B]" />
        </div>
        <div className="h-16 overflow-hidden rounded border border-[#C8A96B]/25">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/avora-logo.webp"
            alt="Social media brand creative"
            width={1254}
            height={1254}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="text-[8px] font-medium tracking-wide text-[#F5F3EF]/85">
          Feed &amp; Story Grid
        </div>
      </div>
    </div>
  );
}

export function YouTubeThumbnailMockup() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#C8A96B]/25 bg-[#0B0B0D] p-3 shadow-[0_20px_45px_rgba(11,11,13,0.3)]">
      {/* Main 16:9 Thumbnail Canvas */}
      <div className="relative aspect-video overflow-hidden rounded-lg border border-[#C8A96B]/30 bg-[#111114]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/frames/ezgif-frame-180.webp"
          alt="YouTube thumbnail design showcase"
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/92 via-[#0B0B0D]/55 to-transparent" />

        {/* High-Impact Overlay Framing */}
        <div className="absolute inset-y-0 left-0 flex w-[68%] flex-col justify-center p-4">
          <span className="inline-flex w-fit items-center gap-1 rounded bg-[#C8A96B] px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.18em] text-[#0B0B0D]">
            <TrendingUp className="h-2.5 w-2.5" />
            <span>HIGH-CONTRAST FOCAL</span>
          </span>
          <div className="mt-2 font-display text-xl font-bold leading-[1.02] text-[#F5F3EF] sm:text-2xl">
            STAND OUT IN EVERY FEED
          </div>
          <span className="mt-1.5 text-[9px] uppercase tracking-[0.2em] text-[#D9BD86]">
            BOLD VISUAL HIERARCHY
          </span>
        </div>

        {/* YouTube Duration Badge */}
        <span className="absolute bottom-2.5 right-2.5 rounded bg-[#0B0B0D]/90 px-2 py-0.5 text-[9px] font-semibold tracking-wider text-[#F5F3EF]">
          14:20
        </span>
      </div>

      {/* Video Card Meta Bar */}
      <div className="mt-2.5 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="h-5 w-5 overflow-hidden rounded-full border border-[#C8A96B]/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/avora-logo.webp"
              alt="Creator channel mark"
              width={1254}
              height={1254}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="text-[10px] font-medium tracking-wide text-[#F5F3EF]/85">
            Scroll-Stopping Thumbnail Architecture
          </span>
        </div>
        <span className="text-[9px] uppercase tracking-[0.18em] text-[#C8A96B]">
          16:9 HD
        </span>
      </div>
    </div>
  );
}
