import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { HERITAGE_CHAPTERS } from "../data/shopData";
import { mapRange, clamp, SIGNATURE_EASE } from "../utils/math";
import { SplitText } from "./SplitText";

/**
 * Sticky Position 300vh Editorial Heritage Journey (Items 2, 4, 5, 6, 7).
 * Rich Dark Burgundy & Burnished Gold palette.
 */
export function StickyHeritageStory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [manualIndex, setManualIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const mapped = Math.floor(
      clamp(mapRange(latest, 0, 0.96, 0, HERITAGE_CHAPTERS.length), 0, HERITAGE_CHAPTERS.length - 1),
    );
    setManualIndex(null);
    setScrollIndex(mapped);
  });

  const activeIndex = manualIndex ?? scrollIndex;
  const active = HERITAGE_CHAPTERS[activeIndex];

  return (
    <section
      aria-label="S.M. Jewellers Craftsmanship Story"
      className="relative bg-gradient-to-b from-[#24050C] via-[#340813] to-[#22050B] border-y border-[#D4AF37]/25"
    >
      <div ref={trackRef} className="track">
        <div className="pinned px-4 sm:px-8 lg:px-14">
          <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Sticky Editorial Copy */}
            <div className="lg:col-span-6 space-y-6 min-w-0">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
                  The Madurai Standard
                </span>
                <span className="h-px flex-1 max-w-[120px] bg-[#D4AF37]/35" />
              </div>

              <SplitText
                as="h2"
                mode="word"
                text="Four Pillars of Pure Trust & Craft"
                className="font-editorial text-3xl sm:text-5xl font-semibold text-[#F8F1E4] leading-[1.12] tracking-[-0.015em]"
              />

              {/* Chapter Progress Rail */}
              <div className="flex gap-5 pt-2">
                <div className="relative w-[3px] shrink-0 bg-[#521221] rounded-full overflow-hidden">
                  <motion.div
                    style={{ height: progressHeight }}
                    className="w-full bg-gradient-to-b from-[#FFF2C6] via-[#D4AF37] to-[#9E7018]"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-3">
                  {HERITAGE_CHAPTERS.map((ch, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={ch.step}
                        type="button"
                        onClick={() => setManualIndex(idx)}
                        className={`w-full text-start rounded-xl border p-4 transition-all duration-500 ${
                          isCurrent
                            ? "border-[#D4AF37]/55 bg-gradient-to-r from-[#450B18]/90 to-[#29060E]/90 shadow-[0_14px_38px_rgba(0,0,0,0.45)]"
                            : "border-[#D4AF37]/15 bg-[#20040A]/55 opacity-65 hover:opacity-90"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.2em]">
                          <span className="min-w-0 text-[#D4AF37] font-semibold">{ch.eyebrow}</span>
                          <span className="shrink-0 font-display text-[#F6E7B8]/80 font-semibold tabular-nums">
                            {ch.step}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl leading-[1.25] text-[#F8F1E4] font-semibold text-balance">
                          {ch.title}
                        </h3>
                        {isCurrent && (
                          <motion.p
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, ease: SIGNATURE_EASE }}
                            className="mt-2 max-w-lg text-sm text-[#E4D5C0] leading-relaxed text-pretty"
                          >
                            {ch.description}
                          </motion.p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Sticky Visual Stage */}
            <div className="lg:col-span-6 min-w-0">
              <motion.div
                style={{ y: imageParallaxY }}
                className="relative aspect-[4/4.3] w-full max-w-[520px] mx-auto rounded-3xl border border-[#D4AF37]/35 bg-[#2A060E] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#160307]">
                  {HERITAGE_CHAPTERS.map((ch, idx) => (
                    <motion.img
                      key={ch.step}
                      src={ch.image}
                      alt={ch.title}
                      decoding="async"
                      initial={false}
                      animate={{
                        opacity: idx === activeIndex ? 1 : 0,
                        scale: idx === activeIndex ? 1.02 : 1.08,
                      }}
                      transition={{ duration: 0.75, ease: SIGNATURE_EASE }}
                      className="absolute inset-0 h-full w-full object-cover outline outline-1 -outline-offset-1 outline-white/10"
                    />
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#190308] via-transparent to-transparent opacity-85" />
                  <div className="absolute bottom-5 inset-x-5 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] tabular-nums">
                        Chapter {active.step} / 04
                      </span>
                      <p className="mt-1 font-editorial text-lg sm:text-xl leading-[1.25] text-[#F8F1E4] text-pretty">
                        {active.highlight}
                      </p>
                    </div>
                    <span className="shrink-0 font-display text-3xl text-[#D4AF37]/50 font-bold tabular-nums">
                      {active.step}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
