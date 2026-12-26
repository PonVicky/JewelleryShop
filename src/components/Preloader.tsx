import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HERITAGE_CHAPTERS, PRODUCTS } from "../data/shopData";
import { SIGNATURE_EASE } from "../utils/math";

const CRITICAL_HERO_ASSETS = [
  "/images/sm-jewellers-logo.png",
  "/images/velvet-drape.jpg",
  "/images/hero-necklace.png",
  "/images/hero-earring-left.png",
  "/images/hero-earring-right.png",
];

const ALL_PRELOAD_ASSETS = Array.from(
  new Set([
    ...CRITICAL_HERO_ASSETS,
    ...PRODUCTS.map((p) => p.image),
    ...HERITAGE_CHAPTERS.map((c) => c.image),
  ]),
);

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    const finish = () => resolve();

    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = src;

    if (img.complete) {
      if (typeof img.decode === "function") {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    }
  });
}

interface PreloaderProps {
  isVisible: boolean;
  onComplete: () => void;
}

export function Preloader({ isVisible, onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let cancelled = false;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minDisplayMs = reducedMotion ? 300 : 1050;
    const maxTimeoutMs = 5000;
    const startTime = performance.now();

    // Total tasks = all unique images + font readiness + document load
    const totalTasks = ALL_PRELOAD_ASSETS.length + 2;
    let completedTasks = 0;

    const markTaskDone = () => {
      if (cancelled) return;
      completedTasks += 1;
      const pct = Math.min(99, Math.round((completedTasks / totalTasks) * 100));
      setProgress((prev) => Math.max(prev, pct));
    };

    const imagePromises = ALL_PRELOAD_ASSETS.map((src) =>
      preloadImage(src).then(markTaskDone),
    );

    const fontsPromise = (
      document.fonts?.ready ? document.fonts.ready : Promise.resolve()
    ).then(markTaskDone, markTaskDone);

    const windowLoadPromise =
      document.readyState === "complete"
        ? Promise.resolve().then(markTaskDone)
        : new Promise<void>((resolve) => {
            window.addEventListener(
              "load",
              () => {
                markTaskDone();
                resolve();
              },
              { once: true },
            );
          });

    let finishTimer = 0;
    const safetyTimer = window.setTimeout(() => {
      if (cancelled) return;
      setProgress(100);
      onComplete();
    }, maxTimeoutMs);

    Promise.all([...imagePromises, fontsPromise, windowLoadPromise]).then(() => {
      if (cancelled) return;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minDisplayMs - elapsed);
      setProgress(100);
      finishTimer = window.setTimeout(() => {
        if (!cancelled) onComplete();
      }, remaining);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      window.clearTimeout(finishTimer);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [isVisible, onComplete]);

  const statusText =
    progress < 40
      ? "Preparing Royal Velvet Showcase…"
      : progress < 85
        ? "Curating 22K Gold & Diamond Collections…"
        : "Welcome to Madurai's Heritage Showroom";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading S.M. Jewellers showroom"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.7, ease: SIGNATURE_EASE }}
          className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden overscroll-contain bg-[#160206] px-6 text-[#F8F1E4]"
        >
          {/* Ambient royal burgundy & gold radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.16)_0%,rgba(82,13,28,0.45)_42%,rgba(16,2,5,0.98)_100%)]"
          />

          <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
            {/* Framed Logo Medallion */}
            <div className="relative flex items-center justify-center px-6 py-5">
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: SIGNATURE_EASE }}
                className="pointer-events-none absolute inset-0 rounded-3xl border border-[#D4AF37]/25 bg-[#24050C]/65 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
              />
              <motion.img
                src="/images/sm-jewellers-logo.png"
                alt="S.M. Jewellers"
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.75, ease: SIGNATURE_EASE }}
                className="relative z-10 h-20 sm:h-24 w-auto object-contain drop-shadow-[0_6px_24px_rgba(212,175,55,0.22)]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: SIGNATURE_EASE }}
              className="mt-6 font-display text-xs uppercase tracking-[0.28em] text-[#D4AF37]"
            >
              Gold &bull; Silver &bull; Diamond
            </motion.p>

            {/* Progress Track */}
            <div className="mt-6 w-full max-w-[260px] space-y-2.5">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#3D0914]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#A67C22] via-[#D4AF37] to-[#FFF2C6]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </div>

              <div className="flex items-center justify-between gap-3 text-xs text-[#D8C9B4]/85">
                <span className="min-w-0 truncate text-start">{statusText}</span>
                <span className="shrink-0 font-display font-semibold text-[#F6E7B8] tabular-nums">
                  {progress}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
