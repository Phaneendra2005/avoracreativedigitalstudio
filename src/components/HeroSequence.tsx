"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroBrandIntro } from "@/components/HeroBrandIntro";

const TOTAL_DESKTOP_FRAMES = 240;
const TOTAL_MOBILE_FRAMES = 240;
const ANCHOR_STEP = 16;
const DESKTOP_MAX_CACHE = 96;
const MOBILE_MAX_CACHE = 72;

const DESKTOP_INDICES = Array.from({ length: TOTAL_DESKTOP_FRAMES }, (_, i) => i + 1);
const MOBILE_INDICES = Array.from({ length: TOTAL_MOBILE_FRAMES }, (_, i) => i + 1);

const MOBILE_MEDIA_QUERY =
  "(max-width: 767px), (max-width: 768px) and (orientation: portrait)";

function pad3(n: number): string {
  return String(n).padStart(3, "0");
}

function getFrameUrl(frameNum: number, mobileMode: boolean): string {
  if (mobileMode) {
    return `/frames-mobile/ezgif-frame-${pad3(frameNum)}.webp`;
  }
  return `/frames/ezgif-frame-${pad3(frameNum)}.webp`;
}

function isAnchorFrame(seqIdx: number, total: number): boolean {
  return seqIdx === 0 || seqIdx === total - 1 || seqIdx % ANCHOR_STEP === 0;
}

function drawFrameToCanvas(
  canvas: HTMLCanvasElement,
  stage: HTMLDivElement,
  img: HTMLImageElement,
  mobileMode: boolean
): boolean {
  if (!img.complete || img.naturalWidth === 0) return false;
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return false;

  const rect = stage.getBoundingClientRect();
  const cw = Math.max(1, Math.floor(rect.width));
  const ch = Math.max(1, Math.floor(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#0B0B0D";
  ctx.fillRect(0, 0, cw, ch);

  const iw = img.naturalWidth;
  const ih = img.naturalHeight;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  if (mobileMode) {
    // Mobile 720x1280 portrait frames: always fill 100% of screen width with zero left/right gaps
    // and zero horizontal clipping of the circular AVORA emblem.
    const scale = cw / iw;
    const drawW = iw * scale;
    const drawH = ih * scale;
    const x = (cw - drawW) / 2;

    let y: number;
    if (drawH <= ch) {
      y = (ch - drawH) / 2;
    } else {
      // On wider portrait screens (e.g. 768x1024), align vertically around the logo focal region (~37.5%)
      const desiredY = ch * 0.48 - ih * 0.375 * scale;
      y = Math.max(ch - drawH, Math.min(0, desiredY));
    }

    ctx.drawImage(img, x, y, drawW, drawH);

    // Subtle top/bottom blend into #0B0B0D only when taller phone screens exceed 9:16 height
    if (drawH < ch - 2) {
      const feather = Math.min(32, drawH * 0.06);
      const topGrad = ctx.createLinearGradient(0, y, 0, y + feather);
      topGrad.addColorStop(0, "#0B0B0D");
      topGrad.addColorStop(1, "rgba(11, 11, 13, 0)");
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, y, cw, feather);

      const botGrad = ctx.createLinearGradient(0, y + drawH - feather, 0, y + drawH);
      botGrad.addColorStop(0, "rgba(11, 11, 13, 0)");
      botGrad.addColorStop(1, "#0B0B0D");
      ctx.fillStyle = botGrad;
      ctx.fillRect(0, y + drawH - feather, cw, feather);
    }

    return true;
  }

  // Desktop (untouched): Stage is h-full w-full on landscape and w-full aspect-video on portrait,
  // so Math.max guarantees 100% width coverage without sub-pixel gaps or logo clipping.
  const scale = Math.max(cw / iw, ch / ih);
  const drawW = iw * scale;
  const drawH = ih * scale;
  const x = (cw - drawW) / 2;
  const y = (ch - drawH) / 2;

  ctx.drawImage(img, x, y, drawW, drawH);
  return true;
}

interface HeroSequenceProps {
  onHeroReleaseChange?: (released: boolean) => void;
}

export function HeroSequence({ onHeroReleaseChange }: HeroSequenceProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const brandScrollFadeRef = useRef<HTMLDivElement | null>(null);

  const [envReady, setEnvReady] = useState<boolean>(false);
  const [isMobileLayout, setIsMobileLayout] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [firstFrameReady, setFirstFrameReady] = useState<boolean>(false);
  const [showScrollHint, setShowScrollHint] = useState<boolean>(true);

  const framesCacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const targetSeqIdxRef = useRef<number>(0);
  const desiredSeqIdxRef = useRef<number>(0);
  const scrollDirRef = useRef<1 | -1>(1);
  const drawnSeqIdxRef = useRef<number>(-1);
  const activeIndicesRef = useRef<number[]>(DESKTOP_INDICES);
  const mobileModeRef = useRef<boolean>(false);
  const schedulePreloadRef = useRef<(() => void) | null>(null);
  const onHeroReleaseChangeRef = useRef(onHeroReleaseChange);
  const lastReleasedRef = useRef<boolean | null>(null);

  useEffect(() => {
    onHeroReleaseChangeRef.current = onHeroReleaseChange;
  }, [onHeroReleaseChange]);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia(MOBILE_MEDIA_QUERY);

    const updateEnv = () => {
      setReducedMotion(mqMotion.matches);
      const useMobile = mqMobile.matches;
      setIsMobileLayout(useMobile);
      mobileModeRef.current = useMobile;
      activeIndicesRef.current = useMobile ? MOBILE_INDICES : DESKTOP_INDICES;
      setEnvReady(true);
    };

    updateEnv();
    mqMotion.addEventListener("change", updateEnv);
    mqMobile.addEventListener("change", updateEnv);
    window.addEventListener("resize", updateEnv, { passive: true });
    return () => {
      mqMotion.removeEventListener("change", updateEnv);
      mqMobile.removeEventListener("change", updateEnv);
      window.removeEventListener("resize", updateEnv);
    };
  }, []);

  useEffect(() => {
    if (!envReady) return;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    let cancelled = false;
    const indices = activeIndicesRef.current;
    const useMobile = mobileModeRef.current;
    const cache = framesCacheRef.current;
    cache.clear();
    drawnSeqIdxRef.current = -1;

    const leadWindow = useMobile ? 24 : 36;
    const trailWindow = useMobile ? 8 : 12;
    const maxCacheSize = useMobile ? MOBILE_MAX_CACHE : DESKTOP_MAX_CACHE;
    const maxConcurrency = useMobile ? 4 : 6;
    let bootstrapDone = false;
    let activeWorkers = 0;

    const pruneCacheIfNeeded = () => {
      if (cache.size <= maxCacheSize) return;
      const target = targetSeqIdxRef.current;
      const dir = scrollDirRef.current;
      const winStart = dir >= 0 ? target - trailWindow : target - leadWindow;
      const winEnd = dir >= 0 ? target + leadWindow : target + trailWindow;

      while (cache.size > maxCacheSize) {
        let farthestIdx: number | null = null;
        let highestEvictScore = -1;

        for (const idx of cache.keys()) {
          if (
            isAnchorFrame(idx, indices.length) ||
            idx === drawnSeqIdxRef.current ||
            idx === desiredSeqIdxRef.current ||
            idx === target
          ) {
            continue;
          }

          let score: number;
          if (idx < winStart) {
            score = (winStart - idx) * (dir >= 0 ? 2 : 1) + 1000;
          } else if (idx > winEnd) {
            score = (idx - winEnd) * (dir < 0 ? 2 : 1) + 1000;
          } else {
            score = Math.abs(idx - target);
          }

          if (score > highestEvictScore) {
            highestEvictScore = score;
            farthestIdx = idx;
          }
        }

        if (farthestIdx === null) break;
        const evicted = cache.get(farthestIdx);
        if (evicted) {
          evicted.onload = null;
          evicted.onerror = null;
        }
        cache.delete(farthestIdx);
      }
    };

    const findBestLoadedIdx = (desiredIdx: number): number | null => {
      const direct = cache.get(desiredIdx);
      if (direct && direct.complete && direct.naturalWidth > 0) {
        return desiredIdx;
      }
      for (let offset = 1; offset < indices.length; offset++) {
        const prev = desiredIdx - offset;
        if (prev >= 0) {
          const imgPrev = cache.get(prev);
          if (imgPrev && imgPrev.complete && imgPrev.naturalWidth > 0) return prev;
        }
        const next = desiredIdx + offset;
        if (next < indices.length) {
          const imgNext = cache.get(next);
          if (imgNext && imgNext.complete && imgNext.naturalWidth > 0) return next;
        }
      }
      return null;
    };

    const renderDesiredFrame = (force = false, overrideIdx?: number) => {
      const playhead =
        overrideIdx !== undefined
          ? overrideIdx
          : reducedMotion
            ? indices.length - 1
            : desiredSeqIdxRef.current;
      const bestIdx = findBestLoadedIdx(playhead);
      if (bestIdx === null) return;
      if (!force && drawnSeqIdxRef.current === bestIdx) return;

      const img = cache.get(bestIdx);
      if (img && drawFrameToCanvas(canvas, stage, img, useMobile)) {
        drawnSeqIdxRef.current = bestIdx;
      }
    };

    const pending = new Set<number>();

    // Initial lightweight keyframe skeleton (~21 frames out of 240) prevents blank frames on fast scrubbing
    // without downloading the entire 240-frame sequence upfront.
    const bootstrapQueue: number[] = [];
    const bootstrapSeen = new Set<number>([0, indices.length - 1]);
    const addBootstrap = (idx: number) => {
      if (idx >= 0 && idx < indices.length && !bootstrapSeen.has(idx)) {
        bootstrapSeen.add(idx);
        bootstrapQueue.push(idx);
      }
    };
    const initialBurst = useMobile ? 6 : 8;
    for (let i = 1; i <= Math.min(initialBurst, indices.length - 1); i++) addBootstrap(i);
    for (let i = ANCHOR_STEP; i < indices.length; i += ANCHOR_STEP) addBootstrap(i);
    for (let i = Math.max(0, indices.length - 3); i < indices.length - 1; i++) addBootstrap(i);
    let bootstrapCursor = 0;

    const loadFrame = (seqIdx: number): Promise<void> => {
      if (seqIdx < 0 || seqIdx >= indices.length) return Promise.resolve();
      if (cache.has(seqIdx) || pending.has(seqIdx)) return Promise.resolve();

      pending.add(seqIdx);
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = async () => {
          if (cancelled) {
            pending.delete(seqIdx);
            img.onload = null;
            img.onerror = null;
            resolve();
            return;
          }
          try {
            if (typeof img.decode === "function") {
              await img.decode();
            }
          } catch {
            // Fall back safely if image decode rejects mid-abort
          }
          pending.delete(seqIdx);
          if (cancelled || img.naturalWidth === 0) {
            img.onload = null;
            img.onerror = null;
            resolve();
            return;
          }
          cache.set(seqIdx, img);
          pruneCacheIfNeeded();

          const playhead = reducedMotion ? indices.length - 1 : desiredSeqIdxRef.current;
          if (seqIdx === 0 || (reducedMotion && seqIdx === indices.length - 1)) {
            setFirstFrameReady(true);
            renderDesiredFrame(true, playhead);
          } else {
            const currentDist = Math.abs(drawnSeqIdxRef.current - playhead);
            const newDist = Math.abs(seqIdx - playhead);
            if (drawnSeqIdxRef.current < 0 || newDist < currentDist) {
              renderDesiredFrame(true, playhead);
            }
          }
          resolve();
        };
        img.onerror = () => {
          pending.delete(seqIdx);
          img.onload = null;
          img.onerror = null;
          resolve();
        };
        img.src = getFrameUrl(indices[seqIdx], useMobile);
      });
    };

    const pickNextFrame = (): number | null => {
      const target = targetSeqIdxRef.current;
      const primarySign = scrollDirRef.current >= 0 ? 1 : -1;
      const secondarySign = -primarySign;

      if (!cache.has(target) && !pending.has(target)) {
        return target;
      }

      // Always prioritize immediate lead frames in the active scroll direction (forward or reverse)
      const leadSpan = Math.min(6, leadWindow);
      for (let d = 1; d <= leadSpan; d++) {
        const idx = target + primarySign * d;
        if (idx >= 0 && idx < indices.length && !cache.has(idx) && !pending.has(idx)) {
          return idx;
        }
      }

      // Fill predictive window ahead in active direction + short buffer behind
      const maxSpan = Math.max(leadWindow, trailWindow);
      for (let d = 1; d <= maxSpan; d++) {
        if (d <= leadWindow) {
          const idx = target + primarySign * d;
          if (idx >= 0 && idx < indices.length && !cache.has(idx) && !pending.has(idx)) {
            return idx;
          }
        }
        if (d <= trailWindow) {
          const idx = target + secondarySign * d;
          if (idx >= 0 && idx < indices.length && !cache.has(idx) && !pending.has(idx)) {
            return idx;
          }
        }
      }

      // Finally drain sparse keyframe anchors & opening burst once, then sleep until scroll moves
      while (bootstrapCursor < bootstrapQueue.length) {
        const idx = bootstrapQueue[bootstrapCursor++];
        if (!cache.has(idx) && !pending.has(idx)) {
          return idx;
        }
      }
      return null;
    };

    const pumpWorkers = () => {
      if (cancelled || reducedMotion || !bootstrapDone) return;
      while (activeWorkers < maxConcurrency) {
        const nextIdx = pickNextFrame();
        if (nextIdx === null) break;
        activeWorkers++;
        void (async () => {
          try {
            let currentIdx: number | null = nextIdx;
            while (!cancelled && currentIdx !== null) {
              await loadFrame(currentIdx);
              if (cancelled) break;
              currentIdx = pickNextFrame();
            }
          } finally {
            activeWorkers = Math.max(0, activeWorkers - 1);
          }
        })();
      }
    };

    schedulePreloadRef.current = pumpWorkers;

    const bootstrapInitial = async () => {
      if (reducedMotion) {
        await loadFrame(indices.length - 1);
        return;
      }
      const initialTasks = [loadFrame(0), loadFrame(indices.length - 1)];
      if (targetSeqIdxRef.current > 0) {
        initialTasks.push(loadFrame(targetSeqIdxRef.current));
      }
      await Promise.all(initialTasks);
      if (cancelled) return;
      bootstrapDone = true;
      pumpWorkers();
    };

    void bootstrapInitial();

    const resizeObserver = new ResizeObserver(() => {
      renderDesiredFrame(true);
    });
    resizeObserver.observe(stage);

    return () => {
      cancelled = true;
      schedulePreloadRef.current = null;
      resizeObserver.disconnect();
      for (const img of cache.values()) {
        img.onload = null;
        img.onerror = null;
      }
      cache.clear();
    };
  }, [envReady, isMobileLayout, reducedMotion]);

  // GSAP ScrollTrigger setup (also coordinates navbar transparency with hero pin lifecycle)
  useEffect(() => {
    const section = sectionRef.current;
    if (!envReady || !section) return;

    gsap.registerPlugin(ScrollTrigger);

    const reportHeroReleased = (released: boolean) => {
      if (lastReleasedRef.current === released) return;
      lastReleasedRef.current = released;
      onHeroReleaseChangeRef.current?.(released);
    };

    if (reducedMotion) {
      const ctxReduced = gsap.context(() => {
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top+=80",
          onEnter: () => reportHeroReleased(false),
          onEnterBack: () => reportHeroReleased(false),
          onLeave: () => reportHeroReleased(true),
          onLeaveBack: () => reportHeroReleased(false),
          onRefresh: (self) => reportHeroReleased(!self.isActive && self.progress >= 1),
        });
        reportHeroReleased(!trigger.isActive && trigger.progress >= 1);
      }, sectionRef);

      return () => {
        ctxReduced.revert();
      };
    }

    let rafId = 0;
    const smoothState = { frameFloat: 0 };

    const ctx = gsap.context(() => {
      const scrollDistance = isMobileLayout ? 2000 : 3200;

      const updateBrandScrollFade = (progress: number) => {
        const el = brandScrollFadeRef.current;
        if (!el) return;
        // Smooth progress fade: 0% -> 100%, 10% -> ~73%, 20% -> ~37%, >=30% -> 0%
        const t = Math.min(1, Math.max(0, progress / 0.3));
        const opacity = Math.max(0, 1 - (0.55 * t + 0.9 * t * t - 0.45 * t * t * t));
        el.style.opacity = opacity.toFixed(3);
        el.style.visibility = opacity <= 0.005 ? "hidden" : "visible";
      };

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: `+=${scrollDistance}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.4,
        onEnter: () => reportHeroReleased(false),
        onEnterBack: () => reportHeroReleased(false),
        onLeave: () => reportHeroReleased(true),
        onLeaveBack: () => reportHeroReleased(false),
        onRefresh: (self) => {
          reportHeroReleased(!self.isActive && self.progress >= 1);
          updateBrandScrollFade(self.progress);
        },
        onUpdate: (self) => {
          const p = self.progress;
          const mapped = Math.min(1, p / 0.88);
          const indices = activeIndicesRef.current;
          const targetIdx = Math.round(mapped * (indices.length - 1));
          const prevTarget = targetSeqIdxRef.current;
          if (targetIdx !== prevTarget) {
            scrollDirRef.current = targetIdx > prevTarget ? 1 : -1;
          }
          targetSeqIdxRef.current = targetIdx;
          schedulePreloadRef.current?.();

          updateBrandScrollFade(p);
          setShowScrollHint(p < 0.08);
          reportHeroReleased(!self.isActive && p >= 1);
        },
      });

      const initialMapped = Math.min(1, trigger.progress / 0.88);
      targetSeqIdxRef.current = Math.round(
        initialMapped * (activeIndicesRef.current.length - 1)
      );
      schedulePreloadRef.current?.();
      updateBrandScrollFade(trigger.progress);
      reportHeroReleased(!trigger.isActive && trigger.progress >= 1);
    }, sectionRef);

    const tick = () => {
      const canvas = canvasRef.current;
      const stage = stageRef.current;
      if (canvas && stage) {
        const target = targetSeqIdxRef.current;
        smoothState.frameFloat += (target - smoothState.frameFloat) * 0.35;
        const desired =
          Math.abs(target - smoothState.frameFloat) < 0.25
            ? target
            : Math.round(smoothState.frameFloat);
        desiredSeqIdxRef.current = desired;

        if (desired !== drawnSeqIdxRef.current) {
          const cache = framesCacheRef.current;
          const indices = activeIndicesRef.current;
          const isReady = (img: HTMLImageElement | undefined): boolean =>
            Boolean(img && img.complete && img.naturalWidth > 0);
          let bestIdx: number | null = null;
          if (isReady(cache.get(desired))) {
            bestIdx = desired;
          } else {
            for (let off = 1; off < indices.length; off++) {
              if (desired - off >= 0 && isReady(cache.get(desired - off))) {
                bestIdx = desired - off;
                break;
              }
              if (desired + off < indices.length && isReady(cache.get(desired + off))) {
                bestIdx = desired + off;
                break;
              }
            }
          }

          if (bestIdx !== null && bestIdx !== drawnSeqIdxRef.current) {
            const img = cache.get(bestIdx);
            if (img && drawFrameToCanvas(canvas, stage, img, mobileModeRef.current)) {
              drawnSeqIdxRef.current = bestIdx;
            }
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [envReady, isMobileLayout, reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="AVORA Creative Digital Studio Interactive Opening"
      className={`relative w-full overflow-hidden bg-[#0B0B0D] ${
        reducedMotion ? "h-[88svh] min-h-[560px]" : "h-[100dvh] min-h-[540px]"
      }`}
    >
      {/* Opening Brand Entrance Overlay (fades out cleanly from 0% to 30% scroll progress) */}
      <HeroBrandIntro scrollFadeRef={brandScrollFadeRef} />

      {/* Full-Width Frame Canvas Stage (full-screen 100vw on both mobile and desktop) */}
      <div className="flex h-full w-full items-center justify-center">
        <div
          ref={stageRef}
          className="relative flex h-full w-full items-center justify-center min-[769px]:[@media(max-aspect-ratio:115/100)]:h-auto min-[769px]:[@media(max-aspect-ratio:115/100)]:aspect-video"
        >
          {/* Immediate First Frame SSR Layer (Prevents blank flash & layout shift before canvas draws) */}
          <picture
            className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${
              firstFrameReady ? "opacity-0" : "opacity-100"
            }`}
          >
            <source
              media="(max-width: 767px), (max-width: 768px) and (orientation: portrait)"
              srcSet={
                reducedMotion
                  ? "/frames-mobile/ezgif-frame-240.webp"
                  : "/frames-mobile/ezgif-frame-001.webp"
              }
            />
            <img
              src={
                reducedMotion
                  ? "/frames/ezgif-frame-240.webp"
                  : "/frames/ezgif-frame-001.webp"
              }
              alt="AVORA Creative Digital Studio cinematic showcase"
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-cover max-[767px]:object-contain min-[768px]:max-[768px]:[@media(orientation:portrait)]:object-cover min-[768px]:max-[768px]:[@media(orientation:portrait)]:object-[50%_5%] min-[769px]:[@media(max-aspect-ratio:115/100)]:object-contain"
            />
          </picture>

          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="relative z-10 block h-full w-full"
          />
        </div>
      </div>

      {/* Seamless Bottom Transition Gradient into Overview Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/40 to-transparent"
      />

      {/* Minimal Bottom Center Scroll Cue (visible only at opening frame) */}
      {!reducedMotion && (
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-6 z-30 flex flex-col items-center gap-1.5 transition-opacity duration-500 ${
            showScrollHint ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#F5F3EF]/75">
            Scroll to Unveil
          </span>
          <span className="h-6 w-[1px] animate-pulse bg-gradient-to-b from-[#C8A96B] to-transparent" />
        </div>
      )}
    </section>
  );
}
