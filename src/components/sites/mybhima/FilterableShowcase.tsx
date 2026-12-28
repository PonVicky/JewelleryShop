"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { buildWhatsAppUrl, computeStoreProduct, formatINR } from "@/lib/storeShared";
import { useStore } from "@/components/sites/sm/StoreContext";
import { SectionHeading } from "./SectionHeading";
import { useCart } from "./CartContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

const FILTER_TABS = [
  { id: "all", label: "All Designs" },
  { id: "haarams", label: "Haarams" },
  { id: "necklaces", label: "Necklaces" },
  { id: "drops", label: "Drops" },
  { id: "bangles", label: "Bangles" },
  { id: "rings", label: "Rings" },
  { id: "silverware", label: "Silverware" },
];

export function FilterableShowcase() {
  const { products, rates, shopInfo } = useStore();
  const { openProduct } = useCart();
  const [activeTabId, setActiveTabId] = useState("all");

  const priced = products.map((p) => computeStoreProduct(p, rates));
  const visibleProducts =
    activeTabId === "all"
      ? (priced.filter((p) => p.featured).length > 0
          ? priced.filter((p) => p.featured)
          : priced
        ).slice(0, 9)
      : priced.filter((p) => p.galleryCategory === activeTabId).slice(0, 9);

  return (
    <section
      id="collections-section"
      className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 bg-white border-y border-[#EFE5D7]"
    >
      <SectionHeading
        eyebrow="Handpicked in Madurai"
        title="Signature Collections"
        subtitle="Select any piece to inspect full gold weight & purity breakdown, or enquire directly on WhatsApp."
      />

      {/* Pill Tabs */}
      <div className="flex justify-center mb-9">
        <div
          role="tablist"
          aria-label="Filter collections"
          className="inline-flex max-w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-full border border-[#E5D8C8] bg-[#F4ECE0] p-1"
        >
          {FILTER_TABS.map((tab) => {
            const active = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTabId(tab.id)}
                className={`whitespace-nowrap rounded-full px-5 py-2 text-[13px] font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#3A0B16] text-[#FFF9EE] font-semibold shadow-sm"
                    : "text-[#5F4E41] hover:text-[#3A0B16]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Clean Product Grid (no cart bag button — WhatsApp & View Details!) */}
      <div className="mx-auto grid max-w-[1340px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {visibleProducts.map((product) => (
          <div
            key={product.id}
            className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E5D8C8] bg-[#FFFDF9] shadow-[0_6px_22px_rgba(58,11,22,0.04)] transition hover:border-[#C69B3A] hover:shadow-[0_14px_34px_rgba(58,11,22,0.09)]"
          >
            <button
              type="button"
              onClick={() => openProduct(product)}
              className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4ECE0] cursor-pointer"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {product.badge && (
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#3A0B16]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F2DE9A] backdrop-blur-sm">
                  {product.badge}
                </span>
              )}
            </button>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8882D]">
                {product.galleryCategoryLabel}
              </p>
              <button
                type="button"
                onClick={() => openProduct(product)}
                className="mt-1 text-left cursor-pointer"
              >
                <h3 className="font-sans text-[17px] font-semibold text-[#2C1F14] line-clamp-1 hover:text-[#3A0B16] transition">
                  {product.name}
                </h3>
              </button>
              <p className="mt-1.5 text-[12.5px] text-[#6B5B4E] line-clamp-2 leading-relaxed">
                {product.purity} · {product.weightRange}
              </p>

              <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-[#F0E6D8] mt-4">
                <div>
                  <p className="text-[10.5px] uppercase tracking-wider text-[#6B5B4E]">
                    Est. From
                  </p>
                  <p className="font-sans text-[21px] sm:text-[24px] font-medium text-[#333333] leading-tight">
                    {formatINR(product.finalPrice)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openProduct(product)}
                    className="rounded-xl border border-[#3A0B16]/30 px-3.5 py-2 text-[12px] font-semibold text-[#3A0B16] transition hover:bg-[#F4ECE0] cursor-pointer"
                  >
                    Details
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      shopInfo,
                      `Hello ${shopInfo.name}, I'd like to enquire about *${product.name}* (${product.purity}, ${product.weightRange}).`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Enquire on WhatsApp about ${product.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white transition hover:bg-[#1ea952]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 rounded-full border border-[#3A0B16] bg-white px-7 py-3 text-[13.5px] font-semibold text-[#3A0B16] shadow-sm transition hover:bg-[#3A0B16] hover:text-[#F2DE9A]"
        >
          <span>View All {products.length} Pieces in Gallery</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
