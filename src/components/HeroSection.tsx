import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowDownRight, MapPin, Star } from "lucide-react";
import { VelvetShaderCanvas } from "./VelvetShaderCanvas";
import { SplitText } from "./SplitText";
import { lerp, mapRange, clamp, SIGNATURE_EASE } from "../utils/math";
import { SHOP_INFO } from "../data/shopData";

/**
 * Hero Section:
 * - Autonomous flowing silky crimson velvet cloth GLSL shader (no cursor reaction on velvet)
 * - Internet-sourced 22K gold necklace & matching drop earrings floating above the velvet
 * - Zero scroll-induced React re-renders & IntersectionObserver-paused RAF
 */
export function HeroSection({ ready = true }: { ready?: boolean }) {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const necklaceRef = useRef<HTMLDivElement>(null);
  const leftEarringRef = useRef<HTMLDivElement>(null);
  const rightEarringRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const jewelryScrollY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const jewelryScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let targetX = 0;
    let targetY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let rafId = 0;
    let isVisible = true;
    const start = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = stage.getBoundingClientRect();
      const nx = mapRange(e.clientX - rect.left, 0, Math.max(1, rect.width), -1, 1);
      const ny = mapRange(e.clientY - rect.top, 0, Math.max(1, rect.height), -1, 1);
      targetX = clamp(nx, -1, 1);
      targetY = clamp(ny, -1, 1);
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const t = (now - start) / 1000;
      smoothX = lerp(smoothX, targetX, 0.08);
      smoothY = lerp(smoothY, targetY, 0.08);

      const floatY = Math.sin(t * 1.15) * 6;
      const swayDeg = Math.sin(t * 0.85) * 1.1 + mapRange(smoothX, -1, 1, -3, 3);
      const tiltX = mapRange(smoothY, -1, 1, 6, -6);
      const tiltY = mapRange(smoothX, -1, 1, -8, 8);

      if (necklaceRef.current) {
        necklaceRef.current.style.transform = `perspective(1100px) translate3d(${smoothX * 12}px, ${
          floatY + smoothY * 8
        }px, 0) rotateX(${tiltX}deg) rotateY(${tiltY}deg) rotateZ(${swayDeg * 0.35}deg)`;
      }

      if (leftEarringRef.current) {
        const earFloat = Math.sin(t * 1.35 + 0.8) * 5;
        const earSwing = Math.sin(t * 1.05 + 0.4) * 3 - smoothX * 3.5;
        leftEarringRef.current.style.transform = `translate3d(${smoothX * 18}px, ${
          earFloat + smoothY * 11
        }px, 0) rotate(${earSwing}deg)`;
      }

      if (rightEarringRef.current) {
        const earFloat = Math.sin(t * 1.35 + 1.9) * 5;
        const earSwing = Math.sin(t * 1.05 + 1.5) * 3 - smoothX * 3.5;
        rightEarringRef.current.style.transform = `translate3d(${smoothX * 22}px, ${
          earFloat + smoothY * 11
        }px, 0) rotate(${earSwing}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 },
    );
    io.observe(hero);

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 pb-10 px-4 sm:px-8 lg:px-14 bg-[#1B0205] overflow-x-clip"
    >
      {/* Real Silky Velvet Cloth Base Image */}
      <img
        src="/images/velvet-drape.jpg"
        alt=""
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover brightness-[0.88] contrast-[1.06]"
      />

      {/* Flowing Silky Velvet Cloth GLSL Shader */}
      <VelvetShaderCanvas scrollYProgress={scrollYProgress} />

      {/* Warm center radial spotlight over the velvet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(245,212,120,0.14)_0%,rgba(120,10,24,0.18)_38%,rgba(10,2,4,0.72)_100%)]"
      />

      {/* Top Meta Strip */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
        transition={{ duration: 0.8, ease: SIGNATURE_EASE }}
        className="relative z-10 mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-3"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#1B0205]/85 ps-3 pe-3.5 py-1.5 text-xs tracking-wider uppercase text-[#F5E6B3]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" strokeWidth={1.5} absoluteStrokeWidth />
          <span>164 Munichalai Rd, Lakshmipuram, Madurai</span>
        </div>

        <a
          href={SHOP_INFO.justdialUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#1B0205]/85 ps-3 pe-3.5 py-1.5 text-xs font-medium text-[#F8F4EC] transition hover:border-[#D4AF37] hover:bg-[#3A050B]"
        >
          <Star className="h-3.5 w-3.5 shrink-0 fill-[#D4AF37] text-[#D4AF37]" strokeWidth={2} absoluteStrokeWidth />
          <span>
            <span className="tabular-nums">{SHOP_INFO.rating} / 5.0</span> Justdial Verified Showroom
          </span>
        </a>
      </motion.div>

      {/* Centerpiece: Floating Internet-Picked 22K Gold Jewellery Set over Velvet */}
      <motion.div
        ref={stageRef}
        style={{ y: jewelryScrollY, scale: jewelryScrollScale }}
        className="relative z-10 mx-auto my-auto w-full max-w-5xl py-4 sm:py-6 flex flex-col items-center justify-center"
      >
        <div className="relative w-full max-w-[540px] sm:max-w-[640px] h-[310px] sm:h-[390px] md:h-[430px] flex items-center justify-center">
          {/* Silk Suspension Cords */}
          <svg
            viewBox="0 0 600 420"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="silkCord" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#9C7722" stopOpacity="0.1" />
                <stop offset="45%" stopColor="#E6C36A" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#B88A1E" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path
              d="M276 0 C272 52, 232 94, 178 118"
              stroke="url(#silkCord)"
              strokeWidth="2.4"
              fill="none"
            />
            <path
              d="M324 0 C328 52, 368 94, 422 118"
              stroke="url(#silkCord)"
              strokeWidth="2.4"
              fill="none"
            />
          </svg>

          {/* Static soft radial shadow pads (GPU-friendly, zero per-frame filter blur) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 h-24 w-[66%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.78)_0%,transparent_72%)]"
          />

          {/* Main 22K Bridal Gold Necklace */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.94 }}
            transition={{ duration: 1.05, ease: SIGNATURE_EASE }}
            className="relative z-20 flex items-center justify-center"
          >
            <div
              ref={necklaceRef}
              className="relative will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img
                src="/images/hero-necklace.png"
                alt="22K Bridal Gold Filigree Necklace displayed on crimson velvet"
                decoding="async"
                className="w-[270px] sm:w-[360px] md:w-[410px] h-auto select-none pointer-events-none brightness-[1.06] contrast-[1.05]"
              />
            </div>
          </motion.div>

          {/* Left Matching Gold Drop Earring */}
          <motion.div
            initial={{ opacity: 0, x: -24, y: 24 }}
            animate={ready ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -24, y: 24 }}
            transition={{ duration: 1.0, delay: 0.18, ease: SIGNATURE_EASE }}
            className="absolute left-3 sm:left-8 md:left-10 bottom-5 sm:bottom-6 z-20"
          >
            <div ref={leftEarringRef} className="will-change-transform origin-top">
              <img
                src="/images/hero-earring-left.png"
                alt="Matching 22K Gold Drop Earring Left"
                decoding="async"
                className="w-[62px] sm:w-[82px] md:w-[92px] h-auto select-none pointer-events-none"
              />
            </div>
          </motion.div>

          {/* Right Matching Gold Drop Earring */}
          <motion.div
            initial={{ opacity: 0, x: 24, y: 24 }}
            animate={ready ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 24, y: 24 }}
            transition={{ duration: 1.0, delay: 0.24, ease: SIGNATURE_EASE }}
            className="absolute right-3 sm:right-8 md:right-10 bottom-5 sm:bottom-6 z-20"
          >
            <div ref={rightEarringRef} className="will-change-transform origin-top">
              <img
                src="/images/hero-earring-right.png"
                alt="Matching 22K Gold Drop Earring Right"
                decoding="async"
                className="w-[62px] sm:w-[82px] md:w-[92px] h-auto select-none pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom English Brand Lockup & CTAs */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-5xl text-center flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, scaleX: 0.5 }}
          animate={ready ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.5 }}
          transition={{ duration: 0.85, ease: SIGNATURE_EASE }}
          className="mb-3 h-px w-36 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
        />

        <SplitText
          as="h1"
          mode="char"
          immediate
          ready={ready}
          text="S.M. Jewellers"
          className="font-display uppercase text-3xl min-[400px]:text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.1] tracking-[0.12em] sm:tracking-[0.14em] text-gold-gradient"
        />

        <SplitText
          as="p"
          mode="word"
          immediate
          ready={ready}
          delay={0.35}
          stagger={0.07}
          text="Gold | Silver | Diamond"
          className="mt-2 font-display text-xs sm:text-lg md:text-xl leading-[1.2] tracking-[0.24em] sm:tracking-[0.38em] text-[#F5E6B3]/95 uppercase"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 0.55, ease: SIGNATURE_EASE }}
          className="mt-3 max-w-lg text-xs sm:text-sm text-[#E6DEC8]/85 font-normal leading-relaxed tracking-wide text-pretty"
        >
          Certified <span className="tabular-nums">916</span> BIS Hallmarked Gold, IGI Diamonds, Pure
          Silverware &amp; Bespoke Bridal Craftsmanship in the heart of Madurai.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, delay: 0.7, ease: SIGNATURE_EASE }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Link
            to="/collections"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C89D28] ps-7 pe-[26px] py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#1A0407] shadow-[0_10px_28px_rgba(212,175,55,0.3)] transition hover:scale-[1.03]"
          >
            <span>Explore Collections</span>
            <ArrowDownRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 rtl:-scale-x-100" strokeWidth={2} absoluteStrokeWidth />
          </Link>

          <Link
            to="/visit"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#1B0205]/80 px-7 py-3 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#F8F4EC] transition hover:border-[#F5E6B3] hover:bg-[#3A050B]"
          >
            <span>Visit Showroom</span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
