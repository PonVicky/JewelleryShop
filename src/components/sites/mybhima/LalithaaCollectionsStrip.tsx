import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_GALLERY_ITEMS } from "@/data/sm/gallery";

const COLLECTION_PILLS = [
  {
    slug: "chains",
    title: "Chains",
    description: "Classic and timeless chains for every occasion.",
    image: "/sites/sm/images/mangalsutra.jpg",
  },
  {
    slug: "rings",
    title: "Rings",
    description: "Elegant gold rings crafted to symbolize beauty, love, and everyday luxury.",
    image: "/sites/sm/images/ring.jpg",
  },
  {
    slug: "bangles",
    title: "Bangles",
    description: "Elegant bangles for a timeless look.",
    image: "/sites/sm/images/gold-bangles-stack.jpg",
  },
  {
    slug: "necklaces",
    title: "Necklaces",
    description: "Beautiful necklaces that add charm to any outfit.",
    image: "/images/gallery/becgsswbane2608515_view_1.jpg",
  },
  {
    slug: "haarams",
    title: "Haarams",
    description: "Exquisite Haaram sets that captivate every gaze.",
    image: "/sites/sm/images/temple-lakshmi-haram.jpg",
  },
  {
    slug: "drops",
    title: "Drops",
    description: "Traditional drops for a festive touch.",
    image: "/images/gallery/becgjswbaea2608221_view_1.jpg",
  },
];

const LATEST_LUXURY_CARDS = [
  {
    slug: "chains",
    label: "Chains",
    image: "/sites/sm/images/mangalsutra.jpg",
  },
  {
    slug: "rings",
    label: "Rings",
    image: "/images/gallery/becgjlwbari2607749_view_1.jpg",
  },
  {
    slug: "bangles",
    label: "Bangles",
    image: "/sites/sm/images/gold-bangles-stack.jpg",
  },
  {
    slug: "necklaces",
    label: "Necklaces",
    image: "/images/gallery/becgsswbane2608514_view_1.jpg",
  },
  {
    slug: "pendants",
    label: "Pendants",
    image: "/images/gallery/becdjlwbape2606622_view_1.jpg",
  },
];

export function LalithaaCollectionsStrip() {
  return (
    <div className="w-full">
      {/* Part 1: OUR COLLECTIONS — 3x2 Pill Cards on Warm Champagne Cream */}
      <section
        aria-label="Our Collections"
        className="w-full bg-[#FFF7E8] px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1260px]">
          <div className="flex flex-col items-center text-center mb-9 sm:mb-11">
            <h2 className="font-libre text-[26px] sm:text-[34px] lg:text-[38px] font-normal uppercase tracking-[0.08em] text-[#1F1411]">
              Our Collections
            </h2>
            <p className="mt-2 font-sans text-[14px] sm:text-[15px] text-[#5F4E41]">
              Explore a range of jewellery across categories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {COLLECTION_PILLS.map((item) => (
              <Link
                key={item.slug}
                href={`/gallery?category=${item.slug}`}
                className="group flex items-center gap-4 rounded-full border border-[#E8DCCA] bg-[#FFFDF8] px-4 py-3.5 shadow-[0_6px_20px_rgba(58,11,22,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-[#C69B3A] hover:shadow-[0_12px_28px_rgba(58,11,22,0.09)]"
              >
                <div className="relative h-[66px] w-[66px] sm:h-[72px] sm:w-[72px] shrink-0 overflow-hidden rounded-full border border-[#EFE5D7] bg-white">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0 pr-2">
                  <h3 className="font-sans text-[16px] sm:text-[17px] font-semibold text-[#1F1411] group-hover:text-[#3A0B16] transition">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-[#6B5B4E] line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Part 2: THE LATEST IN LUXURY — Dark Banner + 5 Overlapping Cards */}
      <section className="w-full bg-[#FFF7E8] pb-12 sm:pb-16">
        {/* Dark Editorial Banner */}
        <div className="relative w-full overflow-hidden bg-[#160408] min-h-[260px] sm:min-h-[300px] lg:min-h-[320px]">
          <div className="absolute inset-y-0 right-0 w-full sm:w-[72%] lg:w-[64%]">
            <Image
              src="/sites/sm/images/pexels-bridal.jpg"
              alt="The Latest in Luxury"
              fill
              className="object-cover object-center opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#160408] via-[#160408]/65 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto flex max-w-[1260px] flex-col justify-center px-6 sm:px-10 pt-12 pb-28 sm:pb-36">
            <h2 className="font-libre text-[26px] sm:text-[36px] lg:text-[42px] font-normal tracking-[0.04em] text-[#E6C775]">
              The Latest in Luxury
            </h2>
            <p className="mt-2 font-sans text-[14px] sm:text-[16px] text-[#F2E7D8]/90">
              Elegance, Crafted for the Moment
            </p>
          </div>
        </div>

        {/* 5 Overlapping Rounded Square Cards */}
        <div className="relative z-20 mx-auto -mt-20 sm:-mt-24 max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
            {LATEST_LUXURY_CARDS.map((card, idx) => (
              <Link
                key={card.slug}
                href={`/gallery?category=${card.slug}`}
                className={`group flex flex-col items-center ${
                  idx === 4 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[18px] border-2 border-[#FFF7E8] bg-[#F5E8D3] shadow-[0_14px_34px_rgba(22,4,8,0.18)] transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_20px_40px_rgba(22,4,8,0.24)]">
                  <Image
                    src={card.image}
                    alt={card.label}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="mt-2.5 font-sans text-[13.5px] sm:text-[14px] font-semibold text-[#1F1411] group-hover:text-[#3A0B16] transition">
                  {card.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-9 flex justify-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-[#3A0B16] px-7 py-3 text-[13.5px] font-semibold text-[#F2DE9A] shadow-md transition hover:bg-[#26060E] hover:scale-[1.02]"
            >
              <span>Explore Full Gallery ({ALL_GALLERY_ITEMS.length} Pieces)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
