"use client";

import { useEffect, useRef, useState } from "react";

type CursorVariant = "default" | "button" | "nav" | "card" | "link" | "text";

function resolveCursorVariant(target: EventTarget | null): CursorVariant {
  if (!(target instanceof Element)) return "default";

  if (target.closest("input, textarea, select, [contenteditable='true']")) {
    return "text";
  }

  if (target.closest("header nav a, footer nav a")) {
    return "nav";
  }

  if (
    target.closest(
      "button, [role='button'], a[download], a[href='#contact'].rounded-full, a[href='#work'].rounded-full, a[href^='mailto:'].rounded-full"
    )
  ) {
    return "button";
  }

  const anchor = target.closest("a");
  if (anchor) {
    if (anchor.classList.contains("rounded-2xl")) {
      return "card";
    }
    if (anchor.classList.contains("rounded-full")) {
      return "button";
    }
    return "link";
  }

  if (
    target.closest(
      "#services .grid > div, #work .grid > div, main section .grid > div[class*='rounded-2xl'], [class*='cursor-pointer']"
    )
  ) {
    return "card";
  }

  return "default";
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncAvailability = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    syncAvailability();
    pointerQuery.addEventListener("change", syncAvailability);
    motionQuery.addEventListener("change", syncAvailability);

    return () => {
      pointerQuery.removeEventListener("change", syncAvailability);
      motionQuery.removeEventListener("change", syncAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("custom-cursor-active");
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("custom-cursor-active");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let currentDotScale = 1;
    let currentRingScale = 1;
    let visible = false;
    let pressed = false;
    let variant: CursorVariant = "default";
    let rafId = 0;

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (Math.abs(mouseX - ringX) < 0.05) ringX = mouseX;
      if (Math.abs(mouseY - ringY) < 0.05) ringY = mouseY;

      let targetDotScale = pressed ? 0.8 : 1;
      let targetRingScale = 1;
      let ringBorder = "rgba(5, 150, 105, 0.65)";
      let ringBg = "transparent";

      if (variant === "button") {
        targetDotScale = pressed ? 0.65 : 0.75;
        targetRingScale = 1.65;
        ringBorder = "rgba(5, 150, 105, 0.9)";
        ringBg = "rgba(221, 245, 236, 0.45)";
      } else if (variant === "nav") {
        targetDotScale = pressed ? 0.75 : 0.9;
        targetRingScale = 1.35;
        ringBorder = "rgba(0, 59, 50, 0.65)";
        ringBg = "rgba(221, 245, 236, 0.3)";
      } else if (variant === "card") {
        targetDotScale = pressed ? 0.75 : 0.9;
        targetRingScale = 1.45;
        ringBorder = "rgba(5, 150, 105, 0.75)";
        ringBg = "rgba(5, 150, 105, 0.08)";
      } else if (variant === "link") {
        targetDotScale = pressed ? 0.75 : 0.9;
        targetRingScale = 1.25;
        ringBorder = "rgba(0, 59, 50, 0.75)";
        ringBg = "rgba(221, 245, 236, 0.2)";
      }

      if (pressed) {
        targetRingScale *= 0.86;
      }

      currentDotScale += (targetDotScale - currentDotScale) * 0.25;
      currentRingScale += (targetRingScale - currentRingScale) * 0.2;

      const hidden = !visible || variant === "text";
      dot.style.opacity = hidden ? "0" : variant === "button" ? "0.85" : "1";
      ring.style.opacity = hidden ? "0" : "1";

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${currentDotScale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${currentRingScale})`;
      ring.style.borderColor = ringBorder;
      ring.style.backgroundColor = ringBg;

      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
      }
      variant = resolveCursorVariant(e.target);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressed = true;
    };

    const onPointerUp = () => {
      pressed = false;
    };

    const onPointerLeave = () => {
      visible = false;
    };

    const onBlur = () => {
      visible = false;
      pressed = false;
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave, { passive: true });
    window.addEventListener("blur", onBlur);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onBlur);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden">
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 h-8 w-8 rounded-full border-[1.5px] opacity-0 transition-[background-color,border-color,opacity] duration-200 will-change-transform"
        style={{ borderColor: "rgba(5, 150, 105, 0.65)" }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 h-2 w-2 rounded-full bg-[#003B32] opacity-0 transition-opacity duration-150 will-change-transform"
      />
    </div>
  );
}
