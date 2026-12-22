"use client";

import { Play } from "lucide-react";

export function WebsiteSplitVisual() {
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#C8A96B]/20 bg-[#0B0B0D] p-2.5 sm:p-3 lg:aspect-[16/9]">
      {/* Subtle radial studio spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_52%_45%,rgba(200,169,107,0.14)_0%,transparent_70%)]"
      />

      {/* Realistic Desktop Monitor Frame */}
      <div className="relative flex w-[84%] flex-col items-center transition-transform duration-300 ease-out group-hover:scale-[1.035]">
        <div className="w-full overflow-hidden rounded-lg border border-[#C8A96B]/35 bg-[#111114] shadow-[0_14px_34px_rgba(0,0,0,0.75)]">
          {/* Monitor Chrome */}
          <div className="flex items-center justify-between border-b border-[#C8A96B]/15 bg-[#0B0B0D] px-2 py-1">
            <div className="flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-[#C8A96B]/80" />
              <span className="h-1 w-1 rounded-full bg-[#F5F3EF]/25" />
              <span className="h-1 w-1 rounded-full bg-[#F5F3EF]/25" />
            </div>
            <span className="text-[6px] uppercase tracking-[0.18em] text-[#929096]">
              AVORA STUDIO
            </span>
            <span className="h-1 w-2 rounded-full bg-[#C8A96B]/50" />
          </div>

          {/* Website Canvas Inside Monitor */}
          <div className="grid grid-cols-12 items-center gap-2 p-2 sm:p-2.5">
            <div className="col-span-7 space-y-1">
              <span className="block text-[5.5px] font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                DIGITAL FLAGSHIP
              </span>
              <div className="font-display text-[11px] font-semibold leading-tight text-[#F5F3EF] sm:text-xs">
                Crafted Digital Presence
              </div>
              <div className="flex items-center gap-1 pt-0.5">
                <span className="rounded-full bg-[#C8A96B] px-1.5 py-0.5 text-[5px] font-bold uppercase tracking-[0.12em] text-[#0B0B0D]">
                  Start
                </span>
                <span className="rounded-full border border-[#C8A96B]/35 px-1.5 py-0.5 text-[5px] uppercase tracking-[0.1em] text-[#F5F3EF]/75">
                  Explore
                </span>
              </div>
            </div>
            <div className="col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded border border-[#C8A96B]/25 bg-[#0B0B0D]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/frames/ezgif-frame-240.webp"
                  alt="Desktop website preview inside monitor"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Warm Ivory Section Band */}
          <div className="grid grid-cols-3 gap-1 bg-[#F4F0E8] px-2 py-1 text-center text-[5px] font-semibold uppercase tracking-[0.1em] text-[#0B0B0D]">
            <span>UI Craft</span>
            <span>Responsive</span>
            <span>Conversion</span>
          </div>
        </div>

        {/* Sleek Monitor Stand Neck & Base */}
        <div className="h-2 w-4 bg-gradient-to-b from-[#2A282D] to-[#17161A]" />
        <div className="h-[3px] w-12 rounded-full bg-gradient-to-r from-transparent via-[#C8A96B]/45 to-transparent" />
      </div>

      {/* Overlapping Smartphone Preview */}
      <div className="absolute bottom-2 right-2 z-10 w-[23%] min-w-[44px] max-w-[74px] overflow-hidden rounded-[10px] border border-[#C8A96B]/55 bg-[#0B0B0D] p-1 shadow-[0_14px_30px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.05]">
        <div className="mx-auto mb-1 h-[2px] w-4 rounded-full bg-[#F5F3EF]/25" />
        <div className="overflow-hidden rounded-[6px] border border-[#C8A96B]/20 bg-[#111114] p-1">
          <div className="aspect-square overflow-hidden rounded-sm bg-[#0B0B0D]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/avora-logo.webp"
              alt=""
              aria-hidden="true"
              width={1254}
              height={1254}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-1 h-1.5 rounded-full bg-[#C8A96B]" />
        </div>
      </div>
    </div>
  );
}

export function VideoSplitVisual() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#C8A96B]/20 bg-[#0B0B0D] lg:aspect-[16/9]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/frames/ezgif-frame-215.webp"
        alt="Promotional and AI video commercial preview"
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/88 via-[#0B0B0D]/20 to-[#0B0B0D]/35" />

      {/* Top Cinema Badge */}
      <div className="absolute left-2.5 right-2.5 top-2.5 flex items-center justify-between">
        <span className="rounded-full border border-[#C8A96B]/40 bg-[#0B0B0D]/75 px-2 py-0.5 text-[7px] font-semibold uppercase tracking-[0.16em] text-[#D9BD86] backdrop-blur-sm">
          PROMO · AI REEL
        </span>
        <span className="rounded bg-[#0B0B0D]/75 px-1.5 py-0.5 text-[7px] tabular-nums text-[#F5F3EF]/85">
          00:18 / 00:30
        </span>
      </div>

      {/* Centered Subtle Play Indicator */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9BD86]/75 bg-[#0B0B0D]/70 text-[#D9BD86] shadow-[0_0_24px_rgba(200,169,107,0.3)] backdrop-blur-md transition-transform duration-300 ease-out group-hover:scale-110">
          <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
        </div>
      </div>

      {/* Bottom Motion Timeline */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 space-y-1">
        <div className="flex items-end justify-between">
          <span className="text-[7px] uppercase tracking-[0.16em] text-[#F5F3EF]/80">
            Visual Storytelling
          </span>
          <div aria-hidden="true" className="flex items-end gap-0.5">
            {[3, 6, 4, 8, 5, 7, 4].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}px` }}
                className="w-[1.5px] rounded-full bg-[#C8A96B]/80"
              />
            ))}
          </div>
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#F5F3EF]/20">
          <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-[#C8A96B] to-[#D9BD86]" />
        </div>
      </div>
    </div>
  );
}

export function PostersSplitVisual() {
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#C8A96B]/20 bg-[#0B0B0D] px-3 py-2 lg:aspect-[16/9]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(200,169,107,0.14)_0%,transparent_70%)]"
      />

      {/* Left Tilted Poster */}
      <div className="relative -mr-[6%] mt-2 flex h-[76%] w-[30%] -rotate-6 flex-col justify-between overflow-hidden rounded-md border border-[#C8A96B]/30 bg-[#151519] p-2 shadow-lg transition-transform duration-300 ease-out group-hover:-translate-x-1 group-hover:-rotate-9">
        <span className="text-[6px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
          POSTER
        </span>
        <div className="font-display text-[10px] font-semibold leading-tight text-[#F5F3EF] sm:text-xs">
          Brand Campaign
        </div>
        <span className="h-[1px] w-6 bg-[#C8A96B]/60" />
      </div>

      {/* Center Upright Warm Ivory Editorial Poster */}
      <div className="relative z-10 flex h-[86%] w-[36%] flex-col justify-between overflow-hidden rounded-md border border-[#D9BD86]/60 bg-[#F4F0E8] p-2 text-[#0B0B0D] shadow-[0_16px_34px_rgba(0,0,0,0.68)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.04]">
        <div className="flex items-center justify-between border-b border-[#0B0B0D]/15 pb-1">
          <span className="text-[5.5px] font-bold uppercase tracking-[0.16em] text-[#9A7B40]">
            EDITION
          </span>
          <span className="h-2.5 w-2.5 shrink-0 overflow-hidden rounded-full border border-[#9A7B40]/60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/avora-logo.webp"
              alt=""
              aria-hidden="true"
              width={1254}
              height={1254}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </span>
        </div>
        <div className="font-display text-[11px] font-semibold leading-[1.05] sm:text-xs">
          Visual Identity
        </div>
        <div className="bg-[#0B0B0D] px-1.5 py-0.5 text-center text-[5px] font-semibold uppercase tracking-[0.16em] text-[#D9BD86]">
          AVORA
        </div>
      </div>

      {/* Right Tilted Social Media Creative */}
      <div className="relative -ml-[6%] mt-2 flex h-[76%] w-[30%] rotate-6 flex-col justify-between overflow-hidden rounded-md border border-[#C8A96B]/35 bg-[#111114] p-2 shadow-lg transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:rotate-9">
        <span className="text-[6px] font-semibold uppercase tracking-[0.16em] text-[#D9BD86]">
          SOCIAL
        </span>
        <div className="rounded border border-[#C8A96B]/25 bg-gradient-to-br from-[#C8A96B]/20 to-transparent p-1.5">
          <div className="font-display text-[9px] font-semibold leading-tight text-[#F5F3EF] sm:text-[10px]">
            Feed Kit
          </div>
        </div>
        <span className="text-[5.5px] uppercase tracking-[0.14em] text-[#929096]">
          4:5 · 9:16
        </span>
      </div>
    </div>
  );
}

export function ThumbnailsSplitVisual() {
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#C8A96B]/20 bg-[#0B0B0D] p-2.5 sm:p-3 lg:aspect-[16/9]">
      {/* Subtle Background Thumbnail Pair */}
      <div className="absolute left-3 top-2.5 w-[56%] -rotate-3 overflow-hidden rounded-md border border-[#C8A96B]/25 bg-[#F4F0E8] p-2 text-[#0B0B0D] opacity-90 shadow-md transition-transform duration-300 ease-out group-hover:-translate-x-1 group-hover:-rotate-6">
        <span className="text-[5.5px] font-bold uppercase tracking-[0.16em] text-[#9A7B40]">
          HIGH CTR
        </span>
        <div className="font-display text-[10px] font-bold leading-tight">
          BOLD VISUAL FOCUS
        </div>
      </div>

      <div className="absolute bottom-2.5 left-3 w-[52%] rotate-2 overflow-hidden rounded-md border border-[#C8A96B]/25 bg-[#151519] p-2 text-[#F5F3EF] opacity-90 shadow-md transition-transform duration-300 ease-out group-hover:-translate-x-0.5 group-hover:rotate-4">
        <span className="text-[5.5px] font-bold uppercase tracking-[0.16em] text-[#C8A96B]">
          STORYTELLING
        </span>
        <div className="font-display text-[10px] font-bold leading-tight">
          CLEAN IMPACT
        </div>
      </div>

      {/* Primary Foreground Creator Thumbnail */}
      <div className="relative z-10 ml-auto w-[72%] overflow-hidden rounded-lg border border-[#C8A96B]/50 bg-[#0B0B0D] shadow-[0_18px_36px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-out group-hover:scale-[1.04]">
        <div className="relative aspect-video">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/frames/ezgif-frame-240.webp"
            alt="YouTube thumbnail design composition"
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/95 via-[#0B0B0D]/72 to-transparent" />
          <div className="absolute inset-y-0 left-0 flex w-[82%] flex-col justify-center p-2.5">
            <span className="w-fit rounded bg-[#C8A96B] px-1.5 py-0.5 text-[5.5px] font-bold uppercase tracking-[0.16em] text-[#0B0B0D]">
              CREATOR SERIES
            </span>
            <div className="mt-1 font-display text-xs font-bold leading-tight text-[#F5F3EF] sm:text-sm">
              BUILT TO STAND OUT
            </div>
          </div>
          <span className="absolute bottom-1.5 right-1.5 rounded bg-[#0B0B0D]/90 px-1 py-0.5 text-[6px] font-semibold tabular-nums text-[#F5F3EF]">
            14:20
          </span>
        </div>
      </div>
    </div>
  );
}
