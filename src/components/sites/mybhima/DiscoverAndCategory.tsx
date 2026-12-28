"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const SM_CATEGORY_CARDS = [
  {
    title: "Bridal & Temple Gold",
    subtitle: "22K 916 BIS Hallmarked Harams & Chokers",
    image: "/sites/sm/images/temple-lakshmi-haram.jpg",
    href: "#collections-section",
  },
  {
    title: "Earrings & Jhumkas",
    subtitle: "Antique Filigree Pearl & Festive Drops",
    image: "/sites/sm/images/pexels-jhumka.jpg",
    href: "#collections-section",
  },
  {
    title: "Bangles & Kadas",
    subtitle: "Traditional Stone-Studded & Bridal Pairs",
    image: "/sites/sm/images/gold-bangles-stack.jpg",
    href: "#collections-section",
  },
  {
    title: "Diamonds & Rings",
    subtitle: "IGI Certified Solitaires & VVS-EF Bands",
    image: "/sites/sm/images/ring.jpg",
    href: "#collections-section",
  },
  {
    title: "Pure Silverware",
    subtitle: "925 & 999 Pooja Thalis, Lamps & Gifts",
    image: "/sites/sm/images/silver-pooja.jpg",
    href: "#collections-section",
  },
  {
    title: "Chains & Mangalsutras",
    subtitle: "Contemporary Daily-Wear Gold Classics",
    image: "/sites/sm/images/mangalsutra.jpg",
    href: "#collections-section",
  },
];

export function DiscoverAndCategory() {
  return (
    <section
      id="categories-section"
      className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
    >
      <SectionHeading
        eyebrow="Curated Showcases"
        title="Explore By Category"
        subtitle="Discover hallmarked gold, certified diamonds, and pure silverware curated at our Munichalai Road showroom."
      />

      <div className="mx-auto grid max-w-[1340px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {SM_CATEGORY_CARDS.map((cat) => (
          <a
            key={cat.title}
            href={cat.href}
            className="group relative flex flex-col overflow-hidden rounded-[22px] border border-[#E5D8C8] bg-white shadow-[0_8px_24px_rgba(58,11,22,0.05)] transition duration-300 hover:-translate-y-0.5 hover:border-[#C69B3A] hover:shadow-[0_14px_34px_rgba(58,11,22,0.1)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#26060E]">
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
            </div>

            <div className="flex items-center justify-between gap-3 bg-[#FFFDF9] px-5 py-4">
              <div>
                <h3 className="font-fraunces text-[16px] sm:text-[19px] lg:text-[22px] font-semibold text-[#2C1F14] group-hover:text-[#3A0B16] transition">
                  {cat.title}
                </h3>
                <p className="mt-0.5 text-[12px] text-[#6B5B4E]">
                  {cat.subtitle}
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5D8C8] bg-[#FBF8F3] text-[#3A0B16] transition group-hover:border-[#3A0B16] group-hover:bg-[#3A0B16] group-hover:text-[#F2DE9A]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
