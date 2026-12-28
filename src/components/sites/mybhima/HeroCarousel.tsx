"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SM_SHOP_INFO, getWhatsAppUrl } from "@/data/sm";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface SMHeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaText: string;
  image: string;
  href: string;
}

const SM_HERO_SLIDES: SMHeroSlide[] = [
  {
    id: "temple-bridal",
    eyebrow: "Madurai Heritage · 916 BIS Hallmarked",
    title: "Timeless Temple Bridal Heirlooms",
    subtitle:
      "Hand-crafted Lakshmi Harams, Kemp bridal sets, and antique gold artistry curated on Munichalai Road.",
    ctaText: "Explore Collections",
    image: "/sites/sm/images/temple-lakshmi-haram.jpg",
    href: "#collections-section",
  },
  {
    id: "kundan-choker",
    eyebrow: "Bridal Exclusive · Hand-Foiled Polki",
    title: "Royal Kundan & Emerald Craft",
    subtitle:
      "Statement bridal chokers with uncut polki stones and pearl borders, tailored for unforgettable celebrations.",
    ctaText: "View Bridal Range",
    image: "/sites/sm/images/temple-haram.jpg",
    href: "#collections-section",
  },
  {
    id: "certified-diamonds",
    eyebrow: "IGI Certified · VVS-EF Clarity",
    title: "Brilliance Made to Last Forever",
    subtitle:
      "Discover solitaire halo rings, diamond bracelets, and everyday fine gold crafted with laser-inscribed purity.",
    ctaText: "Browse Diamonds",
    image: "/sites/sm/images/ring.jpg",
    href: "#collections-section",
  },
  {
    id: "silver-pooja",
    eyebrow: "925 & 999 Pure Silverware",
    title: "Sacred Silver for Auspicious Homes",
    subtitle:
      "Ceremonial pooja thalis, lamps, and sterling silver gifting ensembles presented in bespoke showroom boxes.",
    ctaText: "Explore Silverware",
    image: "/sites/sm/images/silver-pooja.jpg",
    href: "#collections-section",
  },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SM_HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const total = SM_HERO_SLIDES.length;
  const active = SM_HERO_SLIDES[activeIndex];
  const prevSlide = SM_HERO_SLIDES[(activeIndex - 1 + total) % total];
  const nextSlide = SM_HERO_SLIDES[(activeIndex + 1) % total];

  return (
    <section
      aria-label="S.M. Jewellers Showcase"
      className="relative w-full overflow-hidden bg-[#FBF8F3] pt-4 pb-6 sm:pt-5 sm:pb-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative flex w-full items-center justify-center gap-3 sm:gap-5 px-3 sm:px-0">
        {/* Left Peek */}
        <button
          type="button"
          onClick={() => setActiveIndex((activeIndex - 1 + total) % total)}
          aria-label={`Previous: ${prevSlide.title}`}
          className="hidden md:block shrink-0 w-[6%] lg:w-[7%] h-[420px] lg:h-[500px] relative overflow-hidden rounded-r-[24px] opacity-75 hover:opacity-100 transition cursor-pointer"
        >
          <Image src={prevSlide.image} alt="" fill className="object-cover" />
          <div className="absolute inset-0 bg-[#26060E]/45" />
        </button>

        {/* Active Hero Slide (100% Original S.M. Jewellers) */}
        <div className="relative w-full md:w-[86%] lg:w-[82%] h-[410px] sm:h-[440px] lg:h-[500px] shrink-0 overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[#26060E] shadow-[0_18px_46px_rgba(38,6,14,0.18)]">
          <Image
            key={active.id}
            src={active.image}
            alt={active.title}
            fill
            priority
            className="object-cover object-center transition-transform duration-700 animate-bhima-fade-in"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#21050C]/92 via-[#21050C]/62 to-[#21050C]/15" />

          <div className="relative z-10 flex h-full max-w-[640px] flex-col justify-center px-6 sm:px-12 lg:px-16 text-white">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C69B3A]/50 bg-[#3A0B16]/75 px-3.5 py-1 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2DE9A] backdrop-blur-sm">
              {active.eyebrow}
            </p>
            <h1 className="mt-4 font-fraunces text-[36px] sm:text-[42px] xl:text-[54px] font-bold leading-[1.05] tracking-[-0.02em] text-[#FFF9EE]">
              {active.title}
            </h1>
            <p className="mt-3 max-w-[490px] text-[14px] sm:text-[16px] leading-relaxed text-[#F2E7D8]/90">
              {active.subtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={active.href}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C69B3A] to-[#E6C775] px-6 py-3 text-[13px] sm:text-[14px] font-semibold text-[#21050C] shadow-md transition hover:brightness-105"
              >
                <span>{active.ctaText}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={getWhatsAppUrl(`Hello S.M. Jewellers, I'd like to enquire about ${active.title}.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3 text-[13px] sm:text-[14px] font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>
            <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-[#E6D3A7]/80">
              {SM_SHOP_INFO.name} · {SM_SHOP_INFO.locationShort}
            </p>
          </div>
        </div>

        {/* Right Peek */}
        <button
          type="button"
          onClick={() => setActiveIndex((activeIndex + 1) % total)}
          aria-label={`Next: ${nextSlide.title}`}
          className="hidden md:block shrink-0 w-[6%] lg:w-[7%] h-[420px] lg:h-[500px] relative overflow-hidden rounded-l-[24px] opacity-75 hover:opacity-100 transition cursor-pointer"
        >
          <Image src={nextSlide.image} alt="" fill className="object-cover" />
          <div className="absolute inset-0 bg-[#26060E]/45" />
        </button>
      </div>

      {/* Pagination Bars */}
      <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="Hero slides">
        {SM_HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
            onClick={() => setActiveIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeIndex
                ? "w-8 bg-[#3A0B16]"
                : "w-2 bg-[#D6C3A0] hover:bg-[#B8882D]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
