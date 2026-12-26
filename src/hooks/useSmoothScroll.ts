import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * Smooth scroll hook powered by Lenis (Item 1).
 * Tuned for responsive 60-120fps scrolling and resets scroll on route change.
 */
export function useSmoothScroll(resetKey?: string) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.14,
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!resetKey) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [resetKey]);
}
