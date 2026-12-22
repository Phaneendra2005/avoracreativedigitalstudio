"use client";

import { useEffect, useRef, useState } from "react";

type CursorVariant = "default" | "link" | "magnetic" | "card";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mqFine = window.matchMedia("(pointer: fine) and (hover: hover)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const checkEnabled = () => {
      const active = mqFine.matches && !mqMotion.matches;
      setEnabled(active);
      if (active) {
        document.documentElement.classList.add("avora-custom-cursor");
      } else {
        document.documentElement.classList.remove("avora-custom-cursor");
      }
    };

    checkEnabled();
    mqFine.addEventListener("change", checkEnabled);
    mqMotion.addEventListener("change", checkEnabled);

    return () => {
      document.documentElement.classList.remove("avora-custom-cursor");
      mqFine.removeEventListener("change", checkEnabled);
      mqMotion.removeEventListener("change", checkEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let variant: CursorVariant = "default";
    let magneticTarget: HTMLElement | null = null;
    let rafId = 0;

    const applyVariantStyles = (nextVariant: CursorVariant) => {
      if (nextVariant === variant) return;
      variant = nextVariant;

      if (nextVariant === "magnetic") {
        ring.style.width = "52px";
        ring.style.height = "52px";
        ring.style.borderColor = "rgba(217, 189, 134, 0.92)";
        ring.style.backgroundColor = "rgba(200, 169, 107, 0.10)";
        ring.style.boxShadow = "0 0 24px rgba(200, 169, 107, 0.28)";
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(0.75)`;
      } else if (nextVariant === "link") {
        ring.style.width = "42px";
        ring.style.height = "42px";
        ring.style.borderColor = "rgba(200, 169, 107, 0.78)";
        ring.style.backgroundColor = "rgba(200, 169, 107, 0.06)";
        ring.style.boxShadow = "0 0 18px rgba(200, 169, 107, 0.18)";
      } else if (nextVariant === "card") {
        ring.style.width = "48px";
        ring.style.height = "48px";
        ring.style.borderColor = "rgba(200, 169, 107, 0.65)";
        ring.style.backgroundColor = "rgba(200, 169, 107, 0.05)";
        ring.style.boxShadow = "0 0 20px rgba(200, 169, 107, 0.16)";
      } else {
        ring.style.width = "32px";
        ring.style.height = "32px";
        ring.style.borderColor = "rgba(200, 169, 107, 0.52)";
        ring.style.backgroundColor = "transparent";
        ring.style.boxShadow = "0 0 12px rgba(200, 169, 107, 0.10)";
      }
    };

    const resetMagneticTarget = () => {
      if (magneticTarget) {
        magneticTarget.style.transform = "";
        magneticTarget = null;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest<HTMLElement>(
        "[data-cursor], a, button"
      );

      if (interactiveEl) {
        const attr = interactiveEl.getAttribute("data-cursor");
        if (attr === "magnetic") {
          applyVariantStyles("magnetic");
          if (magneticTarget && magneticTarget !== interactiveEl) {
            resetMagneticTarget();
          }
          magneticTarget = interactiveEl;
          const rect = interactiveEl.getBoundingClientRect();
          const offsetX = (mouseX - (rect.left + rect.width / 2)) * 0.14;
          const offsetY = (mouseY - (rect.top + rect.height / 2)) * 0.14;
          interactiveEl.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
        } else if (attr === "card") {
          resetMagneticTarget();
          applyVariantStyles("card");
        } else {
          resetMagneticTarget();
          applyVariantStyles("link");
        }
      } else {
        resetMagneticTarget();
        applyVariantStyles("default");
      }
    };

    const onMouseLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      resetMagneticTarget();
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resetMagneticTarget();
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-8 w-8 rounded-full border border-[#C8A96B]/55 opacity-0 transition-[width,height,border-color,background-color,box-shadow,opacity] duration-200 ease-out"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-[#D9BD86] opacity-0 shadow-[0_0_8px_rgba(217,189,134,0.85)] transition-opacity duration-200"
      />
    </>
  );
}
