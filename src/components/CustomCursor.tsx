import { useEffect, useRef, useState } from "react";
import { lerp, mapRange, clamp } from "../utils/math";

function canShowCustomCursor() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    window.matchMedia("(min-width: 1024px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Luxury Gold Cursor Follower using lerp inside requestAnimationFrame (Items 7 & 8).
 * Disabled on mobile, tablets, touch devices, and prefers-reduced-motion.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(canShowCustomCursor);

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      setEnabled(canShowCustomCursor());
    };

    hoverQuery.addEventListener("change", updateEnabled);
    desktopQuery.addEventListener("change", updateEnabled);
    motionQuery.addEventListener("change", updateEnabled);

    return () => {
      hoverQuery.removeEventListener("change", updateEnabled);
      desktopQuery.removeEventListener("change", updateEnabled);
      motionQuery.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let dotX = targetX;
    let dotY = targetY;
    let currentScale = 1;
    let targetScale = 1;
    let visible = false;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        visible = false;
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;
    };

    const handleTouchStart = () => {
      visible = false;
    };

    const handleOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest("a, button, [data-cursor='hover'], input, select, textarea");
      targetScale = interactive ? 1.85 : 1;
    };

    const handleLeave = () => {
      visible = false;
    };

    const tick = () => {
      // Smooth trailing interpolation via lerp (Item 8)
      const prevX = currentX;
      const prevY = currentY;
      currentX = lerp(currentX, targetX, 0.12);
      currentY = lerp(currentY, targetY, 0.12);
      dotX = lerp(dotX, targetX, 0.36);
      dotY = lerp(dotY, targetY, 0.36);
      currentScale = lerp(currentScale, targetScale, 0.15);

      // Map cursor velocity into subtle ring stretch (Item 7: mapRange)
      const velocity = Math.hypot(currentX - prevX, currentY - prevY);
      const stretch = mapRange(clamp(velocity, 0, 30), 0, 30, 1, 1.25);

      if (ringRef.current) {
        ringRef.current.style.opacity = visible ? "1" : "0";
        ringRef.current.style.transform = `translate3d(${currentX - 18}px, ${currentY - 18}px, 0) scale(${currentScale * stretch})`;
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? "1" : "0";
        dotRef.current.style.transform = `translate3d(${dotX - 3}px, ${dotY - 3}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerover", handleOver, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handleOver);
      window.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/[0.04] opacity-0 transition-opacity duration-300 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#F6E7B8] opacity-0 transition-opacity duration-300 will-change-transform"
      />
    </div>
  );
}
